import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import AboutClient from '@/components/sections/AboutClient';
import { createStaticClient } from '@/lib/supabase/server';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';

export const revalidate = 600;

const META = {
  ar: {
    title: 'رسالتنا ومنهج التلقي',
    description: 'تعرف على رسالة أكاديمية إسلام تبيان ومنهج التلقي بالسند المتصل مع معلمين خريجي جامعة الأزهر للطلاب حول العالم.',
    home: 'الرئيسية',
    crumb: 'من نحن',
  },
  en: {
    title: 'Our Heritage & Scholarly Mission',
    description: 'Discover our mission, Al-Azhar graduate faculty, and classical Isnad teaching methodology for live 1-on-1 Islamic studies.',
    home: 'Home',
    crumb: 'About',
  },
  fr: {
    title: 'Notre Mission et Héritage Académique',
    description: 'Découvrez la mission de notre académie, nos enseignants diplômés d’Al-Azhar et notre pédagogie traditionnelle par Isnad.',
    home: 'Accueil',
    crumb: 'À propos',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const m = META[loc];
  return buildPageMetadata({ locale: loc, route: '/about', title: m.title, description: m.description });
}

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  // Set the locale for static rendering optimization
  setRequestLocale(locale);

  // Fetch content settings from Supabase
  const settings: Record<string, any> = {};

  try {
    const supabase = createStaticClient();
    const { data: dbSettings } = await supabase
      .from('settings')
      .select('*');

    if (dbSettings) {
      dbSettings.forEach((s) => {
        settings[s.key] = s.value;
      });
    }
  } catch (error) {
    console.error('Error loading about page settings from Supabase:', error);
  }

  const loc = normalizeLocale(locale);
  const m = META[loc];
  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: m.home, route: '/' },
      { name: m.crumb, route: '/about' },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }} />
      <AboutClient settings={settings} locale={locale} />
    </>
  );
}
