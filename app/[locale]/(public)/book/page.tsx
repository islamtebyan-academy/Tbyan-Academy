import { getTuition } from '@/lib/public-content';
import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import BookPageLoader, { BookPageFallback } from '@/components/sections/BookPageLoader';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';

export const dynamic = 'force-dynamic';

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
  const [tuition, t] = await Promise.all([getTuition(), getTranslations({ locale, namespace: 'Booking' })]);
  const isRtl = locale === 'ar';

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
    <section className="bg-[#FDFAF3] min-h-screen pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 lg:pb-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDFAF3] to-[#F2ECD8]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10">
        {/* Compact Page Header */}
        <div
          className="booking-header-enter text-center mb-3 sm:mb-5 lg:mb-6"
        >
          <span
            className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-1 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {isRtl ? 'جلسة تقييم مجانية' : locale === 'fr' ? 'ÉVALUATION GRATUITE' : 'COMPLIMENTARY ASSESSMENT'}
          </span>
          <h1
            className={`text-[28px] leading-tight sm:pf-type-h1 text-midnight font-bold mb-1 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}
          >
            {t('title')}
          </h1>
          <p
            className={`hidden sm:block text-[14px] md:text-[15px] max-w-3xl mx-auto text-[#3A332A] ${isRtl ? 'font-cairo' : 'font-dm'}`}
          >
            {t('subtitle')}
          </p>
        </div>

        <Suspense fallback={<BookPageFallback />}>
          <BookPageLoader tuition={tuition} />
        </Suspense>
      </div>
    </section>
    </>
  );
}
