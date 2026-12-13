import { QURAN_COURSE_ORDER } from '@/lib/quran-courses';
import { ARABIC_COURSE_ORDER } from '@/lib/arabic-courses';
import { ISLAMIC_COURSE_ORDER } from '@/lib/islamic-courses';
/**
 * Canonical course-slug to booking-track resolution and Header Mega Menu mapping.
 * Ensures course links and booking URLs always match published course routes cleanly.
 */

export type BookingTrack = 'quran' | 'arabic' | 'islamic';

const QURAN_COURSE_SLUGS = new Set([
  ...QURAN_COURSE_ORDER,
  '10-qiraat',
  'shatibiyyah-durrah',
  'mushaf-script',
  'quranic-sciences-tafsir',
  'waqf-ibtida',
  'qaida-nuraniyyah',
  'juz-amma',
  'kids-adhkar',
]);

const ARABIC_COURSE_SLUGS = new Set([
  ...ARABIC_COURSE_ORDER,
  'arabic-grammar',
  'arabic-literature',
  'alfiya-ibn-malik',
  'arabic-philology',
  'arabic-metrics',
  'creative-writing',
]);

const ISLAMIC_COURSE_SLUGS = new Set([
  ...ISLAMIC_COURSE_ORDER,
  'islamic-fiqh',
  'islamic-creed',
  'principles-of-fiqh',
  'hadith-sciences',
  'seerah',
  'islamic-logic',
  'kids-salah',
  'prophet-stories',
  'kids-ethics',
]);

export function getBookingTrackForSlug(slug?: string | null): BookingTrack | null {
  if (!slug) return null;
  const s = slug.trim().toLowerCase();
  if (QURAN_COURSE_SLUGS.has(s)) return 'quran';
  if (ARABIC_COURSE_SLUGS.has(s)) return 'arabic';
  if (ISLAMIC_COURSE_SLUGS.has(s)) return 'islamic';
  return null;
}

export function buildCourseBookingHref(params: {
  slug: string;
  track: BookingTrack;
  title: string;
}): string {
  const qs = new URLSearchParams({
    courseId: params.slug,
    track: params.track,
    course: params.title,
  });
  return `/book?${qs.toString()}`;
}
