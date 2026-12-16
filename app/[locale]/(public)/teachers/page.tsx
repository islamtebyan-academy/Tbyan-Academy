import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { pageText, teacherKeys } from '@/lib/public-content';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';
import { resolveOptimizedImage } from '@/lib/images';
import TeachersListClient from '@/components/sections/TeachersListClient';
import { scholarsDataFallback } from '@/lib/faculty-fallback';

export const revalidate = 86400;

interface TeachersPageProps {
  params: Promise<{ locale: string }>;
}

const META = {
  ar: {
    title: 'المعلمون المجازون',
    description: 'تعرف على معلمي أكاديمية إسلام تبيان خريجي جامعة الأزهر المجازين بالسند المتصل في القرآن والعربية والعلوم الشرعية.',
    home: 'الرئيسية',
    crumb: 'هيئة التدريس',
    eyebrow: 'هيئة التدريس',
    heading: 'المعلمون المجازون',
    subtitle: 'نخبة من خريجي جامعة الأزهر المجازين بالسند المتصل، يجمعون بين أصالة التلقي وجودة التعليم الفردي المباشر بثلاث لغات.',
    specialty: 'التخصص',
    education: 'الشهادة',
    languages: 'اللغات',
    cta: 'عرض السيرة الذاتية والأوقات',
  },
  en: {
    title: 'Meet Our Scholars & Faculty',
    description: 'Meet our Al-Azhar University graduate instructors teaching private 1-on-1 Quran, Tajweed, Arabic, and Islamic studies.',
    home: 'Home',
    crumb: 'Faculty',
    eyebrow: 'ACADEMIC FACULTY',
    heading: 'Meet Our Scholars',
    subtitle: 'Verified Al-Azhar University graduates bringing classical Isnad scholarship and structured 1-on-1 instruction to every live session.',
    specialty: 'Specialty',
    education: 'Education',
    languages: 'Languages',
    cta: 'View Profile & Schedule',
  },
  fr: {
    title: 'Nos Enseignants et Savants',
    description: 'Découvrez nos enseignants diplômés d’Al-Azhar pour vos cours privés 1-à-1 de Coran, Tajwid, arabe et sciences islamiques.',
    home: 'Accueil',
    crumb: 'Faculté',
    eyebrow: 'CORPS ENSEIGNANT',
    heading: 'Nos Enseignants',
    subtitle: 'Des savants diplômés d’Al-Azhar titulaires d’Ijazat, alliant rigueur traditionnelle et suivi individuel en direct en trois langues.',
    specialty: 'Spécialité',
    education: 'Diplôme',
    languages: 'Langues',
    cta: 'Voir le profil et horaires',
  },
} as const;

export async function generateMetadata({ params }: TeachersPageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const m = META[loc];
  return buildPageMetadata({ locale: loc, route: '/teachers', title: m.title, description: m.description });
}

export default async function TeachersPage({ params }: TeachersPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);
  const copy = META[loc];

  const settings = await pageText([1,2,3].flatMap(index => teacherKeys(index)), loc);

  const getVal = (key: string, fallback: string) => {
    const raw = settings[key]?.[loc] || fallback;
    return loc === 'ar' ? raw.replace(/[\u0640\u064B-\u065F\u0670]/g, '') : raw;
  };

  const scholars = [
    {
      slug: 'ahmed-yahya-zakaria',
      name: getVal('teacher1_name', scholarsDataFallback['ahmed-yahya-zakaria'][loc].name),
      title: getVal('teacher1_title', scholarsDataFallback['ahmed-yahya-zakaria'][loc].title),
      specialty: getVal('teacher1_specialty', scholarsDataFallback['ahmed-yahya-zakaria'][loc].specialty),
      education: getVal('teacher1_education', scholarsDataFallback['ahmed-yahya-zakaria'][loc].education),
      languages: getVal('teacher1_languages', scholarsDataFallback['ahmed-yahya-zakaria'][loc].languages),
      bio: getVal('teacher1_bio', scholarsDataFallback['ahmed-yahya-zakaria'][loc].bio),
      image: resolveOptimizedImage(getVal('teacher1_image', ''), '/images/teacher_ahmed_yahya.webp'),
    },
    {
      slug: 'mohamed-badr',
      name: getVal('teacher2_name', scholarsDataFallback['mohamed-badr'][loc].name),
      title: getVal('teacher2_title', scholarsDataFallback['mohamed-badr'][loc].title),
      specialty: getVal('teacher2_specialty', scholarsDataFallback['mohamed-badr'][loc].specialty),
      education: getVal('teacher2_education', scholarsDataFallback['mohamed-badr'][loc].education),
      languages: getVal('teacher2_languages', scholarsDataFallback['mohamed-badr'][loc].languages),
      bio: getVal('teacher2_bio', scholarsDataFallback['mohamed-badr'][loc].bio),
      image: resolveOptimizedImage(getVal('teacher2_image', ''), '/images/teacher_mohamed_badr.webp'),
    },
    {
      slug: 'hamada-attia-nady',
      name: getVal('teacher3_name', scholarsDataFallback['hamada-attia-nady'][loc].name),
      title: getVal('teacher3_title', scholarsDataFallback['hamada-attia-nady'][loc].title),
      specialty: getVal('teacher3_specialty', scholarsDataFallback['hamada-attia-nady'][loc].specialty),
      education: getVal('teacher3_education', scholarsDataFallback['hamada-attia-nady'][loc].education),
      languages: getVal('teacher3_languages', scholarsDataFallback['hamada-attia-nady'][loc].languages),
      bio: getVal('teacher3_bio', scholarsDataFallback['hamada-attia-nady'][loc].bio),
      image: resolveOptimizedImage(getVal('teacher3_image', ''), '/images/teacher_hamada_attia.webp'),
    },
  ];

  const orgJsonLd = serializeJsonLd(buildOrganizationNode(loc));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbNode(loc, [
      { name: copy.home, route: '/' },
      { name: copy.crumb, route: '/teachers' },
    ]),
  );

  return (
    <section className="bg-[#FDFAF3] min-h-screen pt-28 lg:pt-32 pb-16 relative overflow-hidden pattern-overlay">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }} />

      <TeachersListClient loc={loc} copy={copy} scholars={scholars} />
    </section>
  );
}
