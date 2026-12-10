import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import BlogPageClient from '@/components/sections/BlogPageClient';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';

const META = {
  ar: {
    title: 'المقالات والأبحاث العلمية',
    description: 'مقالات وأبحاث تأصيلية في علوم القرآن والتجويد، النحو والبلاغة العربية، والفقه والعقيدة بإشراف معلمين أزهريين.',
    home: 'الرئيسية',
    crumb: 'المقالات',
  },
  en: {
    title: 'Scholarly Articles & Academic Insights',
    description: 'Read research-backed articles on Quranic recitation, classical Arabic grammar, Islamic jurisprudence, and theology.',
    home: 'Home',
    crumb: 'Articles',
  },
  fr: {
    title: 'Articles Académiques et Recherches',
    description: 'Lisez nos articles sur le Coran, le Tajwid, la grammaire arabe et les sciences islamiques rédigés par nos enseignants.',
    home: 'Accueil',
    crumb: 'Articles',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const m = META[loc];
  return buildPageMetadata({ locale: loc, route: '/blog', title: m.title, description: m.description });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);
  const m = META[loc];

  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: m.home, route: '/' },
      { name: m.crumb, route: '/blog' },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }} />
      <BlogPageClient />
    </>
  );
}
