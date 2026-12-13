import { QURAN_COURSE_ORDER, quranCourse } from '@/lib/quran-courses';
import { ARABIC_COURSE_ORDER, arabicCourse } from '@/lib/arabic-courses';
import { ISLAMIC_COURSE_ORDER, islamicCourse } from '@/lib/islamic-courses';
import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import ProgramsPageClient from '@/components/sections/ProgramsPageClient';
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

export default async function ProgramsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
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
      <Suspense fallback={null}>
        <ProgramsPageClient />
      </Suspense>
    </>
  );
}
