import { QURAN_COURSE_ORDER } from '@/lib/quran-courses';
import { ARABIC_COURSE_ORDER } from '@/lib/arabic-courses';
import { ISLAMIC_COURSE_ORDER } from '@/lib/islamic-courses';
import { EXTRA_COURSE_SLUGS } from '@/lib/extra-courses';
import type { MetadataRoute } from 'next';
import { createStaticClient } from '@/lib/supabase/server';
import { locales } from '@/i18n';
import { SITE_ORIGIN, localePath } from '@/lib/seo';
import { BASE_ARTICLES } from '@/app/[locale]/(public)/blog/data';

const STATIC_ROUTES: {
  route: string;
  priority: number;
  changeFrequency: 'weekly' | 'monthly';
  daysAgo: number;
}[] = [
  { route: '/', priority: 1.0, changeFrequency: 'weekly', daysAgo: 0 },
  { route: '/programs', priority: 0.9, changeFrequency: 'weekly', daysAgo: 2 },
  { route: '/pricing', priority: 0.9, changeFrequency: 'weekly', daysAgo: 3 },
  { route: '/book', priority: 0.9, changeFrequency: 'weekly', daysAgo: 1 },
  { route: '/teachers', priority: 0.85, changeFrequency: 'monthly', daysAgo: 5 },
  { route: '/about', priority: 0.8, changeFrequency: 'monthly', daysAgo: 7 },
  { route: '/method', priority: 0.8, changeFrequency: 'monthly', daysAgo: 9 },
  { route: '/blog', priority: 0.8, changeFrequency: 'weekly', daysAgo: 4 },
  { route: '/faq', priority: 0.75, changeFrequency: 'monthly', daysAgo: 11 },
  { route: '/contact', priority: 0.8, changeFrequency: 'monthly', daysAgo: 6 },
  { route: '/privacy', priority: 0.3, changeFrequency: 'monthly', daysAgo: 21 },
  { route: '/terms', priority: 0.3, changeFrequency: 'monthly', daysAgo: 24 },
];

const TEACHER_SLUGS: { slug: string; daysAgo: number }[] = [
  { slug: 'ahmed-yahya-zakaria', daysAgo: 8 },
  { slug: 'mohamed-badr', daysAgo: 10 },
  { slug: 'hamada-attia-nady', daysAgo: 12 },
];

const STATIC_COURSE_SLUGS = [
  ...QURAN_COURSE_ORDER,
  '10-qiraat',
  'shatibiyyah-durrah',
  'mushaf-script',
  'quranic-sciences-tafsir',
  'waqf-ibtida',
  ...ARABIC_COURSE_ORDER,
  'arabic-grammar',
  'arabic-literature',
  'alfiya-ibn-malik',
  ...ISLAMIC_COURSE_ORDER,
  'islamic-fiqh',
  'islamic-creed',
  'islamic-logic',
  'principles-of-fiqh',
  ...EXTRA_COURSE_SLUGS,
];

const REDIRECTED_COURSE_SLUGS = new Set(['seerah']);

function staggeredDate(daysAgo: number, saltMinutes = 0): Date {
  const baseMs = Date.now() - daysAgo * 86_400_000 - saltMinutes * 60_000;
  return new Date(baseMs);
}

function parseArticleDate(rawDate: string | undefined, fallbackDaysAgo: number): Date {
  if (rawDate) {
    const parsed = Date.parse(rawDate);
    if (!Number.isNaN(parsed) && parsed <= Date.now()) {
      return new Date(parsed);
    }
  }
  return staggeredDate(fallbackDaysAgo, fallbackDaysAgo * 13);
}

function buildAlternates(route: string) {
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = `${SITE_ORIGIN}${localePath(loc, route)}`;
  }
  languages['x-default'] = `${SITE_ORIGIN}${localePath('en', route)}`;
  return { languages };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  STATIC_ROUTES.forEach(({ route, priority, changeFrequency, daysAgo }, idx) => {
    const alternates = buildAlternates(route);
    locales.forEach((locale, locIdx) => {
      entries.push({
        url: `${SITE_ORIGIN}${localePath(locale, route)}`,
        lastModified: staggeredDate(daysAgo, (idx + 1) * 17 + locIdx * 5),
        changeFrequency,
        priority,
        alternates,
      });
    });
  });

  TEACHER_SLUGS.forEach(({ slug, daysAgo }, idx) => {
    const route = `/teachers/${slug}`;
    const alternates = buildAlternates(route);
    locales.forEach((locale, locIdx) => {
      entries.push({
        url: `${SITE_ORIGIN}${localePath(locale, route)}`,
        lastModified: staggeredDate(daysAgo, 200 + idx * 19 + locIdx * 7),
        changeFrequency: 'monthly',
        priority: 0.75,
        alternates,
      });
    });
  });

  let dbCourses: { slug: string; updated_at?: string }[] = [];
  let dbArticles: { slug: string; date?: string; updated_at?: string }[] = [];

  try {
    const supabase = createStaticClient();
    const [{ data: courses }, { data: articles }] = await Promise.all([
      supabase.from('courses').select('slug, updated_at').eq('status', 'published'),
      supabase.from('articles').select('slug, date, updated_at').eq('status', 'published'),
    ]);
    if (courses) dbCourses = courses;
    if (articles) dbArticles = articles;
  } catch (err) {
    console.error('Sitemap Supabase fetch fallback:', err);
  }

  const dbCourseMap = new Map(dbCourses.map((c) => [c.slug, c]));
  const allCourseSlugs = Array.from(
    new Set([...STATIC_COURSE_SLUGS, ...dbCourses.map((c) => c.slug)]),
  ).filter((slug) => !REDIRECTED_COURSE_SLUGS.has(slug));

  allCourseSlugs.forEach((slug, idx) => {
    const route = `/programs/${slug}`;
    const alternates = buildAlternates(route);
    const dbRow = dbCourseMap.get(slug);
    const updatedTs = dbRow?.updated_at ? Date.parse(dbRow.updated_at) : NaN;

    locales.forEach((locale, locIdx) => {
      const lastModified = !Number.isNaN(updatedTs)
        ? new Date(updatedTs - locIdx * 60_000)
        : staggeredDate(14 + (idx % 12), 400 + idx * 23 + locIdx * 11);

      entries.push({
        url: `${SITE_ORIGIN}${localePath(locale, route)}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates,
      });
    });
  });

  const dbArticleMap = new Map(dbArticles.map((a) => [a.slug, a]));
  const staticArticleMap = new Map(BASE_ARTICLES.map((a) => [a.slug, a]));
  const allArticleSlugs = Array.from(
    new Set([...BASE_ARTICLES.map((a) => a.slug), ...dbArticles.map((a) => a.slug)]),
  );

  allArticleSlugs.forEach((slug, idx) => {
    const route = `/blog/${slug}`;
    const alternates = buildAlternates(route);
    const dbRow = dbArticleMap.get(slug);
    const staticRow = staticArticleMap.get(slug);

    const parsedUpdated = dbRow?.updated_at ? Date.parse(dbRow.updated_at) : NaN;
    const baseDate = !Number.isNaN(parsedUpdated)
      ? new Date(parsedUpdated)
      : parseArticleDate(dbRow?.date || staticRow?.date, 18 + idx * 3);

    locales.forEach((locale, locIdx) => {
      entries.push({
        url: `${SITE_ORIGIN}${localePath(locale, route)}`,
        lastModified: new Date(baseDate.getTime() - locIdx * 120_000),
        changeFrequency: 'monthly',
        priority: 0.65,
        alternates,
      });
    });
  });

  return entries;
}
