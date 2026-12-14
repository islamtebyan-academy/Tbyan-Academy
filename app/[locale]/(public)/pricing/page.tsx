import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { pageText, getPublicTuition } from '@/lib/public-content';
import PricingClient from '@/components/sections/PricingClient';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';

export const revalidate = 86400;

const META = {
  ar: {
    title: 'الاشتراكات والخطط الدراسية',
    description: 'باقات مرنة لحصص القرآن واللغة العربية والعلوم الشرعية 1-على-1 عبر زووم تبدأ بحصة تقييم مجانية دون التزامات طويلة.',
    home: 'الرئيسية',
    crumb: 'الأسعار والخطط',
  },
  en: {
    title: 'Academic Memberships & Plans',
    description: 'Transparent monthly and quarterly tuition plans for 1-on-1 live Quran, Arabic, and Islamic studies starting with a free trial.',
    home: 'Home',
    crumb: 'Pricing',
  },
  fr: {
    title: 'Abonnements Académiques et Tarifs',
    description: 'Formules mensuelles et trimestrielles transparentes pour vos cours particuliers de Coran et d’arabe, avec séance d’essai gratuite.',
    home: 'Accueil',
    crumb: 'Tarifs',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const m = META[loc];
  return buildPageMetadata({ locale: loc, route: '/pricing', title: m.title, description: m.description });
}

interface PricingPageProps {
  params: Promise<{ locale: string }>;
}

export default async function PricingPage({ params }: PricingPageProps) {
  const { locale } = await params;

  // Set the locale for static rendering optimization
  setRequestLocale(locale);

  const [settings, tuition] = await Promise.all([
    pageText(['pricing_plan1_name','pricing_plan2_name','pricing_plan3_name'], locale),
    getPublicTuition(),
  ]);

  const loc = normalizeLocale(locale);
  const m = META[loc];
  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: m.home, route: '/' },
      { name: m.crumb, route: '/pricing' },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }} />
      <PricingClient tuition={tuition} settings={settings} locale={locale} />
    </>
  );
}
