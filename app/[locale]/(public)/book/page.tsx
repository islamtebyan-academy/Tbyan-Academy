import { getTuition } from '@/lib/public-content';
import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import BookPageLoader, { BookPageFallback } from '@/components/sections/BookPageLoader';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';

export const revalidate = 600;

const META = {
  ar: {
    title: 'احجز حصة التقييم المجانية',
    description: 'احجز جلسة تقييم مجانية 1-على-1 عبر زووم مع معلمين خريجي جامعة الأزهر لتحديد مستواك وبناء خطتك الدراسية.',
    home: 'الرئيسية',
    crumb: 'احجز تقييمك',
  },
  en: {
    title: 'Book Your Free Academic Assessment',
    description: 'Schedule a complimentary private 1-on-1 Zoom session with Al-Azhar graduate teachers to evaluate your level and study plan.',
    home: 'Home',
    crumb: 'Book Assessment',
  },
  fr: {
    title: 'Réserver Votre Évaluation Gratuite',
    description: 'Planifiez une séance gratuite 1-à-1 sur Zoom avec des enseignants diplômés d’Al-Azhar pour définir votre parcours.',
    home: 'Accueil',
    crumb: 'Réserver',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const m = META[loc];
  return buildPageMetadata({ locale: loc, route: '/book', title: m.title, description: m.description });
}

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);
  const m = META[loc];
  const tuition = await getTuition();

  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: m.home, route: '/' },
      { name: m.crumb, route: '/book' },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }} />
      <Suspense fallback={<BookPageFallback />}>
        <BookPageLoader tuition={tuition} />
      </Suspense>
    </>
  );
}
