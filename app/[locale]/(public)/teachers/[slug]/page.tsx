import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { pageText, teacherKeys } from '@/lib/public-content';
import TeacherProfileClient from '@/components/sections/TeacherProfileClient';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';

interface TeacherProfileProps {
  params: Promise<{ locale: string; slug: string }>;
}

const TEACHER_META: Record<
  string,
  Record<'ar' | 'en' | 'fr', { name: string; desc: string }>
> = {
  'ahmed-yahya-zakaria': {
    ar: {
      name: 'الشيخ أحمد يحيى زكريا',
      desc: 'معلم القرآن الكريم واللغة العربية لغير الناطقين بها — ليسانس أصول الدين من جامعة الأزهر الشريف.',
    },
    en: {
      name: 'Sheikh Ahmed Yahya Zakaria',
      desc: 'Al-Azhar scholar teaching Quranic recitation, Tajweed, and Classical Arabic with connected Ijazat.',
    },
    fr: {
      name: 'Cheikh Ahmed Yahya Zakaria',
      desc: "Enseignant diplômé d'Al-Azhar en Coran, Tajwid et langue arabe classique avec Ijazat certifiées.",
    },
  },
  'mohamed-badr': {
    ar: {
      name: 'الشيخ محمد بدر عبد المرضي حسين',
      desc: 'باحث أزهري ومعلم العلوم الشرعية واللغوية — ماجستير التفسير وعلوم القرآن بجامعة الأزهر الشريف.',
    },
    en: {
      name: 'Sheikh Mohamed Badr',
      desc: 'Al-Azhar researcher teaching Quranic Tafsir, Maliki Fiqh, Logic, and Classical Arabic sciences.',
    },
    fr: {
      name: 'Cheikh Mohamed Badr',
      desc: "Chercheur diplômé d'Al-Azhar spécialisé en Tafsir, Fiqh malékite, logique et langue arabe.",
    },
  },
  'hamada-attia-nady': {
    ar: {
      name: 'د. حمادة عطية نادي أحمد',
      desc: 'باحث دكتوراه في المناهج وطرق التدريس ومعلم اللغة العربية والخط العربي بجامعة الأزهر الشريف.',
    },
    en: {
      name: 'Dr. Hamada Attia Nady',
      desc: 'Al-Azhar PhD researcher specializing in Arabic curriculum pedagogy, manuscript heritage, and calligraphy.',
    },
    fr: {
      name: 'Dr. Hamada Attia Nady',
      desc: "Doctorant d'Al-Azhar spécialisé en didactique de l'arabe classique, patrimoine et calligraphie.",
    },
  },
};

export function generateStaticParams() {
  const slugs = ['ahmed-yahya-zakaria', 'mohamed-badr', 'hamada-attia-nady'];
  const locales = ['en', 'fr', 'ar'];
  const params: { locale: string; slug: string }[] = [];

  locales.forEach((locale) => {
    slugs.forEach((slug) => {
      params.push({ locale, slug });
    });
  });

  return params;
}

export async function generateMetadata({ params }: TeacherProfileProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = normalizeLocale(locale);
  const info = TEACHER_META[slug]?.[loc] || TEACHER_META['ahmed-yahya-zakaria'][loc];
  return buildPageMetadata({
    locale: loc,
    route: `/teachers/${slug}`,
    title: info.name,
    description: info.desc,
  });
}

export default async function TeacherDetailPage({ params }: TeacherProfileProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const slugs = ['ahmed-yahya-zakaria', 'mohamed-badr', 'hamada-attia-nady'];
  if (!slugs.includes(slug)) {
    notFound();
  }

  const settings = await pageText(teacherKeys(slugs.indexOf(slug)+1, true), locale);

  return <TeacherProfileClient settings={settings} locale={locale} slug={slug} />;
}
