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

const TRACKS = {
  quran: {
    ar: { title: 'القرآن والتجويد', description: 'اختر بين تعلّم القراءة وتصحيح التلاوة والحفظ مع معلّمك في دروس فردية.' },
    en: { title: 'Quran & Tajweed', description: 'Learn to read, refine your recitation or memorize the Quran in one-to-one lessons.' },
    fr: { title: 'Coran et tajwid', description: 'Apprenez à lire, à réciter ou à mémoriser le Coran en cours individuels.' },
  },
  arabic: {
    ar: { title: 'اللغة العربية', description: 'ابدأ من الحروف، أو طوّر مهارات المحادثة وفهم العربية في القرآن الكريم.' },
    en: { title: 'Arabic Language', description: 'Start with the alphabet, practise conversation or study Arabic to understand the Quran.' },
    fr: { title: 'Langue arabe', description: 'Découvrez l’alphabet, pratiquez la conversation ou étudiez l’arabe du Coran.' },
  },
  islamic: {
    ar: { title: 'الدراسات الإسلامية', description: 'تعرّف على أصول الدين وادرس السيرة والتفسير والفقه مع معلّمك خطوة بخطوة.' },
    en: { title: 'Islamic Studies', description: 'Explore the foundations of Islam, the Prophet’s life, Quranic interpretation and fiqh.' },
    fr: { title: 'Études islamiques', description: 'Étudiez les fondements de l’islam, la vie du Prophète, le tafsir et le fiqh.' },
  },
  kids: {
    ar: { title: 'النشء والشباب', description: 'دروس تناسب عمر طفلك في قراءة القرآن وحفظه والصلاة والآداب الإسلامية.' },
    en: { title: 'Youth & Kids', description: 'Help your child learn Quran reading, memorization, prayer and Islamic manners.' },
    fr: { title: 'Enfants et jeunes', description: 'Votre enfant apprend à lire et mémoriser le Coran, à prier et à vivre les valeurs de l’islam.' },
  },
} as const;

type Track = keyof typeof TRACKS;
type ProgramsQuery = Record<string, string | string[] | undefined>;
export interface ProgramsProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<ProgramsQuery>;
}

function requestedTrack(query: ProgramsQuery): Track | undefined {
  const track = Array.isArray(query.track) ? query.track[0] : query.track;
  return track === 'quran' || track === 'arabic' || track === 'islamic' || track === 'kids' ? track : undefined;
}

export async function programsMetadata({ params, searchParams }: ProgramsProps, fixedTrack?: Track): Promise<Metadata> {
  const loc = normalizeLocale((await params).locale);
  const track = fixedTrack ?? requestedTrack(await searchParams);
  const m = track ? TRACKS[track][loc] : META[loc];
  return buildPageMetadata({
    locale: loc, route: track ? `/programs/${track}` : '/programs', title: m.title, description: m.description,
  });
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

export async function ProgramsCatalog({ params, searchParams, fixedTrack }: ProgramsProps & { fixedTrack?: Track }) {
  const [{ locale }, query, dbCourses] = await Promise.all([
    params,
    searchParams,
    getPublishedCourses().catch(() => {
      // Keep the built-in catalog available if the public database is slow or offline.
      return [];
    }),
  ]);
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);
  const m = META[loc];
  const track = fixedTrack ?? requestedTrack(query);
  const landing = track ? TRACKS[track][loc] : undefined;

  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: m.home, route: '/' },
      { name: m.crumb, route: '/programs' },
      ...(landing ? [{ name: landing.title, route: `/programs/${track}` }] : []),
    ]),
  );
  // A category uses the exact visible course list from ProgramsPageClient.
  const coursesJsonLd = landing ? null : serializeJsonLd(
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
      {coursesJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: coursesJsonLd }} />}
      <ProgramsPageClient
        key={track ?? 'catalog'}
        initialTrack={track ?? 'quran'}
        landing={landing}
        dbCourses={dbCourses}
        campaign={campaignQuery(query)}
      />
    </>
  );
}
