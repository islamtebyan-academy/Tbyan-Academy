import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import ContactPageClient from '@/components/sections/ContactPageClient';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';

const META = {
  ar: {
    title: 'تواصل معنا',
    description: 'تواصل مباشرة مع مكتب القبول وشؤون الطلاب في أكاديمية إسلام تبيان عبر واتساب أو البريد الإلكتروني أو استمارة الحجز.',
    home: 'الرئيسية',
    crumb: 'تواصل معنا',
  },
  en: {
    title: 'Connect with Academic Advising',
    description: 'Reach our admissions and student affairs desk directly via WhatsApp, email, or our free trial booking form.',
    home: 'Home',
    crumb: 'Contact',
  },
  fr: {
    title: 'Contacter Nos Conseillers Académiques',
    description: 'Contactez notre équipe des admissions par WhatsApp, e-mail ou via le formulaire pour réserver votre essai gratuit.',
    home: 'Accueil',
    crumb: 'Contact',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const m = META[loc];
  return buildPageMetadata({ locale: loc, route: '/contact', title: m.title, description: m.description });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);
  const m = META[loc];

  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: m.home, route: '/' },
      { name: m.crumb, route: '/contact' },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }} />
      <ContactPageClient />
    </>
  );
}
