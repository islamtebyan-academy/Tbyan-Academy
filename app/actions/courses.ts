'use server';

import type { CourseEntry } from '@/lib/catalog-types';
import { revalidatePath, updateTag } from 'next/cache';
import { storeImage } from '@/lib/portal-media';
import { getAdminSession } from '@/lib/admin-session';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export async function saveCourse(formData: FormData) {
  const session = await getAdminSession();
  if (!session) return { error: 'Unauthorized.' };
  const supabaseAdmin = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const courseId = formData.get('courseId') as string;
  const slug = formData.get('slug') as string;
  const registrationLink = formData.get('registrationLink') as string;
  const zoomLink = formData.get('zoomLink') as string;
  const status = formData.get('status') as string || 'hidden';
  const locale = formData.get('locale') as string || 'en';

  // Read trilingual values
  const titleAr = formData.get('titleAr') as string;
  const titleEn = formData.get('titleEn') as string;
  const titleFr = formData.get('titleFr') as string;

  const shortDescAr = formData.get('shortDescAr') as string;
  const shortDescEn = formData.get('shortDescEn') as string;
  const shortDescFr = formData.get('shortDescFr') as string;

  const fullDescAr = formData.get('fullDescAr') as string;
  const fullDescEn = formData.get('fullDescEn') as string;
  const fullDescFr = formData.get('fullDescFr') as string;

  const instructorAr = formData.get('instructorAr') as string;
  const instructorEn = formData.get('instructorEn') as string;
  const instructorFr = formData.get('instructorFr') as string;

  const durationAr = formData.get('durationAr') as string;
  const durationEn = formData.get('durationEn') as string;
  const durationFr = formData.get('durationFr') as string;

  // Read dynamic single page content values
  const whatYouLearnAr = formData.get('whatYouLearnAr') as string;
  const whatYouLearnEn = formData.get('whatYouLearnEn') as string;
  const whatYouLearnFr = formData.get('whatYouLearnFr') as string;

  const outcomesAr = formData.get('outcomesAr') as string;
  const outcomesEn = formData.get('outcomesEn') as string;
  const outcomesFr = formData.get('outcomesFr') as string;

  const studyPlanAr = formData.get('studyPlanAr') as string;
  const studyPlanEn = formData.get('studyPlanEn') as string;
  const studyPlanFr = formData.get('studyPlanFr') as string;

  if (!slug) {
    return { error: 'Slug is required.' };
  }

  // Fetch existing course if editing
  let existingCourse: CourseEntry | null = null;
  if (courseId) {
    const { data, error } = await session.db
      .from('courses')
      .select('*')
      .eq('id', courseId)
      .single();
    if (error || !data) return { error: 'Unable to load the current version.' };
    existingCourse = data;
  }

  // Verify at least one title exists
  if (!existingCourse && !titleAr && !titleEn && !titleFr) {
    return { error: 'At least one title translation is required for new courses.' };
  }

  // Handle Image Upload if any
  const imageFile = formData.get('imageFile') as File;
  let imageUrl = formData.get('existingImageUrl') as string || '';

  if (imageFile instanceof File && imageFile.size > 0) {
    const result = await storeImage(supabaseAdmin, imageFile, locale, 'courses');
    if (!result.url) return { error: result.error };
    imageUrl = result.url;
  }

  // Helpers to parse lists
  const parseLineItems = (text: string) => {
    if (!text) return [];
    return text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
  };

  const parseKeyValueItems = (text: string) => {
    if (!text) return [];
    return text
      .split('\n')
      .map(line => {
        const parts = line.split('|');
        const title = parts[0]?.trim() || '';
        const desc = parts[1]?.trim() || '';
        return { title, desc };
      })
      .filter(item => item.title.length > 0);
  };

  // Helper to merge translation fields
  const mergeLocaleObject = (
    fieldKey: 'title' | 'instructor' | 'duration' | 'short_description' | 'full_description',
    formValues: { ar: string; en: string; fr: string }
  ) => {
    const existing = existingCourse ? existingCourse[fieldKey] : {};
    const merged = { ...existing };

    if (formValues.ar !== undefined && formValues.ar !== null && formValues.ar.trim() !== '') {
      merged.ar = formValues.ar;
    }
    if (formValues.en !== undefined && formValues.en !== null && formValues.en.trim() !== '') {
      merged.en = formValues.en;
    }
    if (formValues.fr !== undefined && formValues.fr !== null && formValues.fr.trim() !== '') {
      merged.fr = formValues.fr;
    }

    return merged;
  };

  const mergeJsonLocaleObject = (
    fieldKey: 'what_you_learn' | 'study_plan' | 'outcomes',
    formValues: Partial<Record<'ar' | 'en' | 'fr', string[] | { title: string; desc: string }[]>>
  ) => {
    const existing = existingCourse ? existingCourse[fieldKey] : {};
    const merged: Record<string, unknown> = { ...existing };

    if (formValues.ar !== undefined && formValues.ar !== null) {
      merged.ar = formValues.ar;
    }
    if (formValues.en !== undefined && formValues.en !== null) {
      merged.en = formValues.en;
    }
    if (formValues.fr !== undefined && formValues.fr !== null) {
      merged.fr = formValues.fr;
    }

    return merged;
  };

  // Structure dynamic trilingual payload
  const payload = {
    title: mergeLocaleObject('title', { ar: titleAr, en: titleEn, fr: titleFr }),
    slug,
    short_description: mergeLocaleObject('short_description', { ar: shortDescAr, en: shortDescEn, fr: shortDescFr }),
    full_description: mergeLocaleObject('full_description', { ar: fullDescAr, en: fullDescEn, fr: fullDescFr }),
    image_url: imageUrl,
    instructor: mergeLocaleObject('instructor', { ar: instructorAr, en: instructorEn, fr: instructorFr }),
    duration: mergeLocaleObject('duration', { ar: durationAr, en: durationEn, fr: durationFr }),
    registration_link: registrationLink,
    zoom_link: zoomLink,
    status,
    what_you_learn: mergeJsonLocaleObject('what_you_learn', {
      ar: whatYouLearnAr !== undefined && whatYouLearnAr !== null ? parseLineItems(whatYouLearnAr) : undefined,
      en: whatYouLearnEn !== undefined && whatYouLearnEn !== null ? parseLineItems(whatYouLearnEn) : undefined,
      fr: whatYouLearnFr !== undefined && whatYouLearnFr !== null ? parseLineItems(whatYouLearnFr) : undefined
    }),
    outcomes: mergeJsonLocaleObject('outcomes', {
      ar: outcomesAr !== undefined && outcomesAr !== null ? parseKeyValueItems(outcomesAr) : undefined,
      en: outcomesEn !== undefined && outcomesEn !== null ? parseKeyValueItems(outcomesEn) : undefined,
      fr: outcomesFr !== undefined && outcomesFr !== null ? parseKeyValueItems(outcomesFr) : undefined
    }),
    study_plan: mergeJsonLocaleObject('study_plan', {
      ar: studyPlanAr !== undefined && studyPlanAr !== null ? parseKeyValueItems(studyPlanAr) : undefined,
      en: studyPlanEn !== undefined && studyPlanEn !== null ? parseKeyValueItems(studyPlanEn) : undefined,
      fr: studyPlanFr !== undefined && studyPlanFr !== null ? parseKeyValueItems(studyPlanFr) : undefined
    }),
    updated_at: new Date().toISOString()
  };

  let dbError = null;

  if (courseId) {
    // Update existing course
    const { error } = await supabaseAdmin
      .from('courses')
      .update(payload)
      .eq('id', courseId).select('id').single();
    dbError = error;
  } else {
    // Create new course
    const { error } = await supabaseAdmin
      .from('courses')
      .insert([payload]);
    dbError = error;
  }

  if (dbError) {
    return { error: dbError.message };
  }

  refreshCatalog(locale, slug, existingCourse?.slug);
  return { success: true };
}

export async function deleteCourse(courseId: string, locale: string = 'en') {
  const session = await getAdminSession();
  if (!session) return { error: 'Unauthorized.' };
  const db = createSupabaseClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const { data, error } = await db.from('courses').delete().eq('id', courseId).select('slug').single();
  if (error || !data) return { error: 'Deletion not confirmed.' };

  // Shared images may still be referenced by another page. Remove them explicitly in the library.
  refreshCatalog(locale, data.slug);
  return { success: true };
}

function refreshCatalog(locale: string, slug: string, oldSlug?: string) {
  updateTag('programs-published-courses');
  revalidatePath('/' + locale + '/portal/courses');
  for (const lang of ['ar', 'en', 'fr']) {
    revalidatePath('/' + lang);
    revalidatePath('/' + lang + '/programs');
    for (const track of ['quran', 'islamic', 'arabic', 'kids']) {
      revalidatePath('/' + lang + '/programs/' + track);
    }
    if (slug) revalidatePath('/' + lang + '/programs/' + slug);
    if (oldSlug && slug !== oldSlug) revalidatePath('/' + lang + '/programs/' + oldSlug);
  }
}
