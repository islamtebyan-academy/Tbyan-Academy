import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { createStaticClient } from '@/lib/supabase/server';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { buildBreadcrumbNode, buildOrganizationNode, serializeJsonLd } from '@/lib/schema';
import { resolveOptimizedImage } from '@/lib/images';
import TeachersListClient from '@/components/sections/TeachersListClient';

export const revalidate = 600;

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

const scholarsDataFallback: Record<
  string,
  Record<'ar' | 'en' | 'fr', { name: string; title: string; specialty: string; education: string; languages: string; bio: string }>
> = {
  'ahmed-yahya-zakaria': {
    ar: {
      name: 'الشيخ أحمد يحيى زكريا',
      title: 'معلم القرآن الكريم واللغة العربية لغير الناطقين بها',
      specialty: 'تعليم القرآن والتجويد واللغة العربية',
      education: 'ليسانس أصول الدين من جامعة الأزهر الشريف',
      languages: 'العربية، الإنجليزية، الفرنسية، التركية',
      bio: 'معلم قرآن كريم ولغة عربية لغير الناطقين بها يجمع بين الأصالة والوسائل التعليمية الحديثة، ويمتلك خبرة واسعة في التدريس المباشر عبر الإنترنت وتطوير مهارات الطلاب اللغوية والدينية.',
    },
    en: {
      name: 'Sheikh Ahmed Yahya Zakaria',
      title: 'Quran & Arabic Scholar',
      specialty: 'Quran, Tajweed & Classical Arabic',
      education: 'Bachelor in Usul al-Din, Al-Azhar University',
      languages: 'Arabic, English, French, Turkish',
      bio: 'A dedicated educator specializing in Quranic studies and classical Arabic for non-Arabic speakers. He blends traditional methodology with interactive tools and holds multiple connected Ijazat.',
    },
    fr: {
      name: 'Cheikh Ahmed Yahya Zakaria',
      title: 'Enseignant du Saint Coran et de la Langue Arabe',
      specialty: 'Coran, Tajwid et Arabe Classique',
      education: "Licence en Oussoul al-Din, Université d'Al-Azhar",
      languages: 'Arabe, Anglais, Français, Turc',
      bio: "Enseignant dévoué du Coran et de la langue arabe pour les non-arabophones, alliant authenticité traditionnelle et pédagogie interactive.",
    },
  },
  'mohamed-badr': {
    ar: {
      name: 'الشيخ محمد بدر عبد المرضي حسين',
      title: 'باحث أزهري ومعلم العلوم الشرعية واللغوية',
      specialty: 'التفسير وعلوم القرآن، الفقه المالكي، واللغة العربية',
      education: 'ماجستير في التفسير وعلوم القرآن — جامعة الأزهر الشريف',
      languages: 'العربية، الإنجليزية',
      bio: 'باحث أزهري متخصص في التفسير وعلوم القرآن والفقه المالكي، يجمع في تدريسه بين أصالة المنهج الأزهري القائم على ضبط المتون والشروح وبين أساليب التقديم الحديثة الواضحة.',
    },
    en: {
      name: 'Sheikh Mohamed Badr',
      title: 'Islamic Sciences Scholar',
      specialty: 'Tafsir, Maliki Fiqh & Logic',
      education: 'MA in Tafsir & Quranic Sciences, Al-Azhar University',
      languages: 'Arabic, English',
      bio: 'An Al-Azhar graduate specializing in Quranic exegesis and Maliki jurisprudence, pairing classical text mastery with clear structured instruction for international students.',
    },
    fr: {
      name: 'Cheikh Mohamed Badr',
      title: "Diplômé d'Al-Azhar & Enseignant en Sciences Islamiques",
      specialty: 'Tafsir, Fiqh Malékite et Logique',
      education: "Master en Tafsir, Université d'Al-Azhar",
      languages: 'Arabe, Anglais',
      bio: "Chercheur diplômé d'Al-Azhar spécialisé en exégèse coranique et jurisprudence malékite, conjuguant maîtrise des textes classiques et pédagogie claire.",
    },
  },
  'hamada-attia-nady': {
    ar: {
      name: 'د. حمادة عطية نادي أحمد',
      title: 'باحث دكتوراه في المناهج وطرق التدريس ومعلم الخط العربي',
      specialty: 'المناهج وطرق التدريس، اللغة العربية، والخط العربي',
      education: 'باحث دكتوراه بجامعة الأزهر الشريف',
      languages: 'العربية، الإنجليزية',
      bio: 'باحث دكتوراه في المناهج وطرق التدريس متخصص في تعليم اللغة العربية لغير الناطقين بها وتحقيق التراث والخط العربي مع خبرة أكاديمية ممتدة.',
    },
    en: {
      name: 'Dr. Hamada Attia Nady',
      title: 'Arabic Pedagogy Specialist',
      specialty: 'Curriculum Design, Classical Arabic & Calligraphy',
      education: 'PhD Researcher, Al-Azhar University',
      languages: 'Arabic, English',
      bio: 'A PhD researcher in Arabic curriculum and instructional methodology specializing in classical Arabic literacy, manuscript heritage, and structured pedagogy for non-native speakers.',
    },
    fr: {
      name: 'Dr. Hamada Attia Nady',
      title: 'Doctorant en Didactique et Spécialiste en Arabe Classique',
      specialty: 'Didactique, Arabe Classique et Calligraphie',
      education: "Doctorant, Université d'Al-Azhar",
      languages: 'Arabe, Anglais',
      bio: "Chercheur en didactique de l'arabe spécialisé dans l'enseignement aux non-arabophones, la calligraphie et l'étude des manuscrits.",
    },
  },
};

export default async function TeachersPage({ params }: TeachersPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);
  const copy = META[loc];

  const settings: Record<string, Record<string, string>> = {};
  try {
    const supabase = createStaticClient();
    const { data: dbSettings } = await supabase.from('settings').select('*');
    if (dbSettings) {
      dbSettings.forEach((s: { key: string; value: Record<string, string> }) => {
        settings[s.key] = s.value;
      });
    }
  } catch (error) {
    console.error('Error fetching teachers settings:', error);
  }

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
