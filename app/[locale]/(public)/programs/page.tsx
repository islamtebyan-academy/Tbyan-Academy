import { QURAN_COURSE_ORDER, quranCourse } from '@/lib/quran-courses';
import { ARABIC_COURSE_ORDER, arabicCourse } from '@/lib/arabic-courses';
import { ISLAMIC_COURSE_ORDER, islamicCourse } from '@/lib/islamic-courses';
import { unstable_cache } from 'next/cache';
import { createStaticClient } from '@/lib/supabase/server';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import ProgramsPageClient, { type DbCourse } from '@/components/sections/ProgramsPageClient';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildCourseItemListNode,
  buildOrganizationNode,
  serializeJsonLd,
} from '@/lib/schema';

const META = {
  ar: {
    title: 'البرامج والمناهج الدراسية',
    description: 'تصفح برامج القرآن والتجويد بالسند المتصل، اللغة العربية الفصحى، العلوم الشرعية، وبرامج الأطفال مع خريجي جامعة الأزهر.',
    home: 'الرئيسية',
    crumb: 'البرامج والمناهج',
  },
  en: {
    title: 'Academic Programs & Courses',
    description: 'Explore private 1-on-1 programs in Quran & Tajweed under Isnad, Classical Arabic linguistics, Islamic sciences, and youth foundations.',
    home: 'Home',
    crumb: 'Programs',
  },
  fr: {
    title: 'Programmes Académiques et Cursus',
    description: 'Découvrez nos programmes 1-à-1 en Coran et Tajwid, arabe classique, sciences islamiques et parcours jeunesse avec des diplômés d’Al-Azhar.',
    home: 'Accueil',
    crumb: 'Programmes',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const m = META[loc];
  return buildPageMetadata({ locale: loc, route: '/programs', title: m.title, description: m.description });
}

// Cache only public course data. The selected track and campaign stay request-specific.
const getPublishedCourses = unstable_cache(async (): Promise<DbCourse[]> => {
  const { data, error } = await createStaticClient()
    .from('courses')
    .select('slug,title,image_url,short_description,duration,instructor')
    .eq('status', 'published')
    .abortSignal(AbortSignal.timeout(800));

  if (error) throw error;
  return data ?? [];
}, ['programs-published-courses'], { revalidate: 300 });

type ProgramsQuery = Record<string, string | string[] | undefined>;

function campaignQuery(query: ProgramsQuery) {
  const campaign = new URLSearchParams();
  for (const [key, values] of Object.entries(query)) {
    if (!/^(utm_.+|gclid|gbraid|wbraid|gad_source|gad_campaignid|dclid|fbclid|msclkid|_gl)$/i.test(key)) continue;
    for (const value of Array.isArray(values) ? values : [values]) {
      if (value !== undefined) campaign.append(key, value);
    }
  }
  return campaign.toString();
}

export default async function ProgramsPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<ProgramsQuery>;
}) {
  const [{ locale }, query, dbCourses] = await Promise.all([
    params,
    searchParams,
    getPublishedCourses().catch(() => {
      // Keep the built-in catalog available if the public database is slow or offline.
      return [];
    }),
  ]);
  const track = Array.isArray(query.track) ? query.track[0] : query.track;
  const initialTrack = track === 'arabic' || track === 'islamic' || track === 'kids' ? track : 'quran';
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);
  const m = META[loc];

  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: m.home, route: '/' },
      { name: m.crumb, route: '/programs' },
    ]),
  );
  const coursesJsonLd = serializeJsonLd(
    buildCourseItemListNode(loc, [
      ...QURAN_COURSE_ORDER.map(slug => {
        const course = quranCourse(loc, slug);
        return { name: course.title, description: course.tagline, route: '/programs/' + slug };
      }),
      ...ARABIC_COURSE_ORDER.map(slug => {
        const course = arabicCourse(loc, slug);
        return { name: course.title, description: course.tagline, route: '/programs/' + slug };
      }),
      {
        name: loc === 'ar' ? 'النحو واللغة العربية' : loc === 'fr' ? 'Arabe Classique' : 'Classical Arabic Grammar',
        description: m.description,
        route: '/programs/arabic-grammar',
      },
      ...ISLAMIC_COURSE_ORDER.map(slug => {
        const course = islamicCourse(loc, slug);
        return { name: course.title, description: course.tagline, route: '/programs/' + slug };
      }),
      {
        name: loc === 'ar' ? 'الفقه الإسلامي' : loc === 'fr' ? 'Jurisprudence Islamique' : 'Islamic Jurisprudence (Fiqh)',
        description: m.description,
        route: '/programs/islamic-fiqh',
      },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: coursesJsonLd }} />
      <ProgramsPageClient
        key={initialTrack}
        initialTrack={initialTrack}
        dbCourses={dbCourses}
        campaign={campaignQuery(query)}
      />
    </>
  );
}
