import MotionLoop from '@/components/ui/MotionLoop';
import { QURAN_COURSE_ORDER, isQuranFoundation, isCombinedCourse } from '@/lib/quran-courses';
import { ARABIC_COURSE_ORDER, isArabicFoundation, type ArabicCourse } from '@/lib/arabic-courses';
import { ISLAMIC_COURSE_ORDER, isIslamicFoundation, type IslamicCourse } from '@/lib/islamic-courses';
import { EXTRA_COURSE_SLUGS } from '@/lib/extra-courses';
import React, { cache } from 'react';
import type { Metadata } from 'next';
import Link from '@/components/ui/PublicLink';
import Image from 'next/image';
import CampaignTeacherBadge from '@/components/sections/CampaignTeacherBadge';
import CampaignSocialProof from '@/components/sections/CampaignSocialProof';
import CampaignPricing from '@/components/sections/CampaignPricing';
import { campaignBookingHref, campaignOfferCopy } from '@/lib/campaign-offer';
import { notFound, permanentRedirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { createStaticClient } from '@/lib/supabase/server';
import {
  BookOpen,
  Award,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  Compass,
  Feather,
  Check,
} from 'lucide-react';
import { CalendarCheckSvg, ManuscriptOpenSvg } from '@/components/ui/AcademyIcons';
import { MotionReveal, MotionStagger, MotionItem } from '@/components/ui/MotionReveal';
import { resolveOptimizedImage } from '@/lib/images';
import { getPublicTuition } from '@/lib/public-content';
import { formatUsd } from '@/lib/pricing';
import { buildPageMetadata, localePath, normalizeLocale } from '@/lib/seo';
import { buildCourseBookingHref, getBookingTrackForSlug } from '@/lib/course-routing';

import {
  CourseDbItem,
  COURSES_DATABASE,
  CourseDetailProps,
  getStaticSlug,
} from '../data';

export const revalidate = 86400;

const REDIRECTED_COURSE_SLUGS = new Set(['seerah']);

const fetchStoredCourse = cache(async (slug: string) => {
  try {
    const supabase = createStaticClient();
    const { data: storedCourse } = await supabase
      .from('courses')
      .select('*')
      .eq('slug', slug)
      .single();
    return isCombinedCourse(slug, storedCourse?.title) ? null : storedCourse;
  } catch {
    return null;
  }
});

export async function generateStaticParams() {
  const staticSlugs = [
    ...QURAN_COURSE_ORDER,
    '10-qiraat',
    'shatibiyyah-durrah',
    'mushaf-script',
    'quranic-sciences-tafsir',
    'waqf-ibtida',
    ...ARABIC_COURSE_ORDER,
    'arabic-grammar',
    'arabic-literature',
    'alfiya-ibn-malik',
    ...ISLAMIC_COURSE_ORDER,
    'islamic-fiqh',
    'islamic-creed',
    'islamic-logic',
    'principles-of-fiqh',
    ...EXTRA_COURSE_SLUGS,
  ];

  try {
    const supabase = createStaticClient();
    const { data: courses } = await supabase.from('courses').select('slug');

    const dbSlugs = courses?.map((c) => c.slug) || [];
    const allSlugs = Array.from(new Set([...staticSlugs, ...dbSlugs])).filter(
      (s) => !REDIRECTED_COURSE_SLUGS.has(s),
    );
    const locales = ['en', 'fr', 'ar'];
    const params: { locale: string; slug: string }[] = [];

    locales.forEach((locale) => {
      allSlugs.forEach((slug) => {
        params.push({ locale, slug });
      });
    });

    return params;
  } catch (error) {
    console.error('Error generating dynamic static params:', error);
    const locales = ['en', 'fr', 'ar'];
    const params: { locale: string; slug: string }[] = [];
    locales.forEach((locale) => {
      staticSlugs.forEach((slug) => {
        params.push({ locale, slug });
      });
    });
    return params;
  }
}

export async function generateMetadata({ params }: CourseDetailProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = normalizeLocale(locale);
  const effectiveSlug = slug === 'seerah' ? 'prophetic-seerah' : slug;
  const dbCourse = await fetchStoredCourse(effectiveSlug);
  const staticSlug = getStaticSlug(effectiveSlug);
  const staticCourse = COURSES_DATABASE[loc]?.[staticSlug] || COURSES_DATABASE.en?.[staticSlug];

  const resolvedTitle = dbCourse?.title?.[loc] || dbCourse?.title?.en || staticCourse?.title;
  const resolvedDescription =
    dbCourse?.short_description?.[loc] ||
    dbCourse?.short_description?.en ||
    staticCourse?.tagline;

  if (!resolvedTitle) {
    return buildPageMetadata({
      locale: loc,
      route: `/programs/${effectiveSlug}`,
      title: loc === 'ar' ? 'تفاصيل المقرر الدراسي' : loc === 'fr' ? 'Détails du Programme' : 'Course Details',
      description:
        loc === 'ar'
          ? 'دراسة فردية مباشرة عبر الإنترنت مع نخبة من علماء الأزهر المجازين.'
          : 'Private 1-on-1 live online instruction with certified Al-Azhar scholars.',
    });
  }

  return buildPageMetadata({
    locale: loc,
    route: `/programs/${effectiveSlug}`,
    title: resolvedTitle,
    description:
      resolvedDescription ||
      (loc === 'ar'
        ? 'دراسة فردية مباشرة عبر الإنترنت مع نخبة من علماء الأزهر المجازين.'
        : 'Private 1-on-1 live online instruction with certified Al-Azhar scholars.'),
    image:
      isQuranFoundation(effectiveSlug) ||
      isArabicFoundation(effectiveSlug) ||
      isIslamicFoundation(effectiveSlug)
        ? staticCourse?.image
        : undefined,
  });
}

const getCourseIcon = (path: string) => {
  const p = path.toLowerCase();
  if (p.includes('قرآن') || p.includes('quran') || p.includes('coran')) {
    return <Award className="w-4 h-4 text-[#7A5C12]" aria-hidden="true" />;
  }
  if (
    p.includes('عرب') ||
    p.includes('arabic') ||
    p.includes('لغة') ||
    p.includes('لسان') ||
    p.includes('أدب') ||
    p.includes('نحو') ||
    p.includes('صرف') ||
    p.includes('gramm') ||
    p.includes('liter') ||
    p.includes('arabe')
  ) {
    return <Feather className="w-4 h-4 text-[#7A5C12]" aria-hidden="true" />;
  }
  return <Compass className="w-4 h-4 text-[#7A5C12]" aria-hidden="true" />;
};

const getTrackFromSlug = (slug: string): string => {
  const s = slug.toLowerCase();
  if (isIslamicFoundation(s)) {
    return 'islamic';
  }
  if (isArabicFoundation(s)) {
    return 'arabic';
  }
  if (
    ['quran-tajweed', '10-qiraat', 'shatibiyyah-durrah', 'mushaf-script', 'quranic-sciences-tafsir', 'waqf-ibtida'].includes(s) ||
    s.includes('quran') ||
    s.includes('tajweed') ||
    s.includes('qiraat') ||
    s.includes('recitation')
  ) {
    return 'quran';
  }
  if (
    ['arabic-grammar', 'arabic-literature', 'alfiya-ibn-malik', 'arabic-philology', 'arabic-metrics', 'creative-writing'].includes(s) ||
    s.includes('arabic') ||
    s.includes('grammar') ||
    s.includes('nahw') ||
    s.includes('linguistics')
  ) {
    return 'arabic';
  }
  if (
    ['islamic-fiqh', 'islamic-creed', 'principles-of-fiqh', 'hadith-sciences', 'seerah', 'islamic-logic'].includes(s) ||
    s.includes('islamic') ||
    s.includes('fiqh') ||
    s.includes('creed') ||
    s.includes('hadith') ||
    s.includes('shariah') ||
    s.includes('aqidah') ||
    s.includes('logic') ||
    s.includes('seerah')
  ) {
    return 'islamic';
  }
  return 'kids';
};

const getTrackTitle = (track: string, locale: string): string => {
  if (locale === 'ar') {
    if (track === 'quran') return 'مسار القرآن الكريم';
    if (track === 'arabic') return 'مسار اللغة العربية';
    if (track === 'islamic') return 'مسار العلوم الشرعية';
    return 'مسار النشء والشباب';
  }
  if (locale === 'fr') {
    if (track === 'quran') return 'Parcours Coran';
    if (track === 'arabic') return 'Langue Arabe';
    if (track === 'islamic') return 'Sciences Islamiques';
    return 'Parcours Jeunesse';
  }
  if (track === 'quran') return 'Quranic Sciences Path';
  if (track === 'arabic') return 'Classical Arabic Path';
  if (track === 'islamic') return 'Shariah Path';
  return 'Youth Path';
};

interface CourseLabels {
  back: string;
  duration: string;
  level: string;
  syllabus: string;
  delivery: string;
  deliveryVal: string;
  importance: string;
  learnTitle: string;
  outcomesTitle: string;
  howItWorks: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaBtn: string;
  heroCta: string;
  contactBtn: string;
  relatedTitle: string;
  relatedDesc: string;
  relatedBtn: string;
  studyPlanTitle: string;
  studyPlanDesc: string;
  milestone: string;
  certificateTitle: string;
  certificateDesc: string;
  certificationBadge: string;
}

const LABELS_BY_LOCALE: Record<'ar' | 'en' | 'fr', CourseLabels> = {
  ar: {
    back: 'العودة لجميع البرامج الدراسية',
    duration: 'مدة المقرر',
    level: 'المستوى الأكاديمي',
    syllabus: 'الكتاب المنهجي',
    delivery: 'نظام التعليم',
    deliveryVal: 'حصة فردية مباشرة (معلم لطالب)',
    importance: 'أهمية المقرر وأبعاده العلمية',
    learnTitle: 'المحاور العلمية في هذا المسار',
    outcomesTitle: 'مخرجات التعلم والملكات المكتسبة',
    howItWorks: 'منهجية التلقي ونظام الدراسة',
    ctaTitle: 'ابدأ تحصيلك العلمي بجلسة تقييم مجانية',
    ctaDesc: 'سجل الآن للقاء أحد شيوخنا ومنسقينا الأكاديميين لتحديد مستواك الحالي وتصميم خطتك الدراسية المخصصة.',
    ctaBtn: 'احجز جلسة التقييم المجانية',
    heroCta: 'احجز تقييمك المجاني',
    contactBtn: 'تواصل مع الدعم الأكاديمي',
    relatedTitle: 'مقررات تراثية متممة ذات صلة',
    relatedDesc: 'علوم ومتون شقيقة تدعم حصيلتك وتوسع آفاق الفهم الأصولي واللغوي لديك.',
    relatedBtn: 'تفاصيل المقرر',
    studyPlanTitle: 'خريطة المنهج والترقي العلمي',
    studyPlanDesc: 'تفصيل مراحل التحصيل والمسائل المقررة في هذا المسار الدراسي لتأصيل الفهم المتكامل.',
    milestone: 'المرحلة',
    certificateTitle: 'الإجازة الأكاديمية والشهادة المعتمدة',
    certificateDesc: 'بعد إتمام دراسة المقرر واجتياز الاختبار الشفهي النهائي، يمنح الطالب سنداً متصلاً أو شهادة تخرج معتمدة من شيوخنا الأزهريين.',
    certificationBadge: 'إسناد متصل وإجازة معتمدة',
  },
  en: {
    back: 'Back to Academic Programs',
    duration: 'Course Duration',
    level: 'Academic Level',
    syllabus: 'Core Manual',
    delivery: 'Delivery Method',
    deliveryVal: '1-on-1 Private Live Tuition',
    importance: 'Scholarly Importance of this Course',
    learnTitle: 'Core Curriculum Breakdown',
    outcomesTitle: 'Key Learning Outcomes',
    howItWorks: 'Our Pedagogy & Traditional Reception',
    ctaTitle: 'Begin Your Scholarly Journey with a Free Assessment',
    ctaDesc: 'Meet with one of our academic coordinators to evaluate your current level, tailor your syllabus, and schedule weekly live classes.',
    ctaBtn: 'Schedule Free Assessment',
    heroCta: 'Book Free Trial',
    contactBtn: 'Contact Academic Office',
    relatedTitle: 'Complementary Scholarly Courses',
    relatedDesc: 'Sciences and classical treatises that reinforce your core curriculum and broaden your mastery.',
    relatedBtn: 'Course Details',
    studyPlanTitle: 'Academic Curriculum Roadmap',
    studyPlanDesc: 'A structured breakdown of the modules and milestones guiding your progress through this course.',
    milestone: 'Module',
    certificateTitle: 'Academic Certification & Isnad',
    certificateDesc: 'Upon completing the syllabus and passing the oral examination, students receive a traditional connected Isnad (Ijaza) or verified certificate.',
    certificationBadge: 'Verified Traditional Ijaza',
  },
  fr: {
    back: 'Retour aux Programmes Académiques',
    duration: 'Durée du Cours',
    level: 'Niveau Académique',
    syllabus: "Manuel d'Étude",
    delivery: 'Format du Cours',
    deliveryVal: 'Cours Particulier Direct 1-à-1',
    importance: 'Importance Académique de ce Cours',
    learnTitle: 'Ce Que Vous Allez Maîtriser',
    outcomesTitle: 'Compétences & Objectifs Atteints',
    howItWorks: 'Notre Méthodologie & Transmission',
    ctaTitle: 'Commencez par une Évaluation Gratuite',
    ctaDesc: "Rencontrez l'un de nos coordinateurs académiques pour évaluer votre niveau, personnaliser votre programme et fixer vos horaires.",
    ctaBtn: 'Réserver Votre Évaluation',
    heroCta: 'Essai Gratuit',
    contactBtn: 'Contacter le Bureau Académique',
    relatedTitle: 'Cours Académiques Complémentaires',
    relatedDesc: 'Sciences et traités classiques pour approfondir votre cursus et élargir vos horizons.',
    relatedBtn: 'Détails du Cours',
    studyPlanTitle: "Plan d'Études & Progression",
    studyPlanDesc: "Détails des étapes de progression et critères d'évaluation pour maîtriser ce programme.",
    milestone: 'Étape',
    certificateTitle: 'Certification Académique & Isnad',
    certificateDesc: "Après avoir terminé le texte et réussi l'examen oral final, l'étudiant reçoit une Ijaza traditionnelle avec Isnad ou un certificat validé.",
    certificationBadge: 'Ijaza Académique Vérifiée',
  },
};

const QURAN_LABELS = {
  en: {
    action: 'Book a Free Assessment', deliveryVal: 'One-on-one on Zoom', syllabus: 'Study material',
    certificationBadge: 'Oral assessment', certificateTitle: 'Progress and the Isnad pathway',
    certificateDesc: 'Your teacher checks accuracy, fluency and recall through live recitation. An Ijaza is a separate qualification. It requires the approved pathway, a complete recitation as prescribed and the authorization of a qualified teacher.',
    seal: 'Individual feedback', feedback: 'Recite, review corrections and agree on the next passage.',
    review: 'Review the passages you have studied and set your next goal with your teacher.',
  },
  ar: {
    action: 'احجز تقييمًا مجانيًا', deliveryVal: 'دروس فردية على Zoom', syllabus: 'مادة الدراسة',
    certificationBadge: 'العرض الشفهي', certificateTitle: 'متابعة التقدم ومسار الإسناد',
    certificateDesc: 'يقيس معلمك دقة القراءة والطلاقة وثبات الحفظ من خلال التلاوة المباشرة. وللإجازة مسار مستقل يتطلب استيفاء الشروط المعتمدة وإتمام العرض المطلوب وإذن الشيخ المجاز.',
    seal: 'متابعة فردية', feedback: 'اعرض تلاوتك وراجع التصحيحات وحدد المقطع التالي.',
    review: 'راجع المقاطع التي درستها وحدد هدفك التالي مع المعلم على ضوء أدائك.',
  },
  fr: {
    action: 'Réserver une évaluation gratuite', deliveryVal: 'Cours individuel sur Zoom', syllabus: 'Support de cours',
    certificationBadge: 'Évaluation orale', certificateTitle: 'Progression et parcours d’isnad',
    certificateDesc: 'Le professeur évalue la précision, la fluidité et la mémorisation à l’oral. L’ijaza relève d’un parcours distinct. Elle exige le respect des conditions du cursus agréé, la récitation intégrale requise et l’accord du maître habilité.',
    seal: 'Suivi individuel', feedback: 'Récitez, revoyez les corrections et choisissez le prochain passage.',
    review: 'Reprenez les passages étudiés et fixez votre prochain objectif avec le professeur.',
  },
};

type FoundationOverride = {
  action: string;
  deliveryVal: string;
  syllabus: string;
  importance?: string;
  certificationBadge: string;
  certificateTitle: string;
  certificateDesc: string;
  seal: string;
  feedback: string;
  review: string;
  liveStep?: string;
};

const ARABIC_LABELS: Record<'en' | 'ar' | 'fr', Record<ArabicCourse, FoundationOverride>> = {
  en: {
    'arabic-for-beginners': {
      action: 'Book a Free Assessment',
      deliveryVal: 'One-on-one on Zoom',
      syllabus: 'Study material',
      certificationBadge: 'Beginner roadmap',
      certificateTitle: 'Step-by-step reading & writing from scratch',
      certificateDesc:
        'Designed for complete beginners with zero prior Arabic. Your tutor builds letter recognition, correct pronunciation, vowel marks (harakat), word joining, and simple reading and writing at your pace.',
      seal: '1-on-1 beginner tutor',
      feedback: 'Read aloud, practise writing, and build steady confidence each lesson.',
      review: 'Check reading accuracy and simple sentence writing with your tutor to plan each next step.',
      liveStep: 'Interactive 1-on-1 Zoom lessons with guided reading, writing practice, and live correction.',
    },
    'quranic-arabic': {
      action: 'Book a Free Assessment',
      deliveryVal: 'One-on-one on Zoom',
      syllabus: 'Study material',
      certificationBadge: 'How this course differs',
      certificateTitle: 'Focused on meaning — distinct from Tajweed & Tafsir',
      certificateDesc:
        'Tajweed trains recitation pronunciation and rules; Tafsir explores scholarly exegesis and commentary. Quranic Arabic bridges the gap by teaching high-frequency Quranic words, 3-letter roots, and practical grammar so you understand verses directly.',
      seal: 'Roots & verse meaning',
      feedback: 'Spot recurring Quranic words and roots directly as you read.',
      review: 'Apply newly learned roots and grammar structures to fresh passages from the Quran.',
      liveStep: 'Live 1-on-1 Zoom classes analyzing real Quranic vocabulary, roots, and sentence patterns.',
    },
    'modern-standard-arabic': {
      action: 'Book a Free Assessment',
      deliveryVal: 'One-on-one on Zoom',
      syllabus: 'Study material',
      importance: 'Conversation & Live Oral Practice in Fusha',
      certificationBadge: 'Live speaking every class',
      certificateTitle: 'Modern Standard Arabic (Fusha) — not a local dialect',
      certificateDesc:
        'Every lesson dedicates real speaking and listening time to practical Fusha used across news, formal life, travel, and study. You converse aloud with your tutor from day one with immediate gentle correction — never a regional dialect.',
      seal: 'Oral Fusha conversation',
      feedback: 'Listen, respond aloud, and build natural everyday Fusha fluency.',
      review: 'Practise unscripted everyday dialogues and track listening and speaking fluency with your tutor.',
      liveStep: 'Live 1-on-1 Zoom speaking & listening practice in Modern Standard Arabic with real-time feedback.',
    },
  },
  ar: {
    'arabic-for-beginners': {
      action: 'احجز تقييمًا مجانيًا',
      deliveryVal: 'دروس فردية على Zoom',
      syllabus: 'مادة الدراسة',
      certificationBadge: 'مسار المبتدئين',
      certificateTitle: 'تدرّج عملي من الحروف حتى الجمل البسيطة',
      certificateDesc:
        'مخصص لمن يبدأ العربية من الصفر دون خبرة سابقة. ينتقل معك المعلم خطوة بخطوة من أشكال الحروف وأصواتها والحركات إلى وصل الكلمات وقراءة وكتابة جمل بسيطة بثقة.',
      seal: 'معلم فردي للمبتدئين',
      feedback: 'اقرأ بصوت مسموع، تدرّب على الكتابة، وابنِ ثقتك في كل حصة.',
      review: 'راجع دقة قراءتك وكتابة الجمل البسيطة مع معلمك لتحديد خطوة الدرس التالي.',
      liveStep: 'دروس فردية تفاعلية عبر Zoom تجمع بين القراءة والكتابة والتصحيح الفوري بمرونة تامة.',
    },
    'quranic-arabic': {
      action: 'احجز تقييمًا مجانيًا',
      deliveryVal: 'دروس فردية على Zoom',
      syllabus: 'مادة الدراسة',
      certificationBadge: 'الفرق عن التجويد والتفسير',
      certificateTitle: 'فهم لغة القرآن — وليس التجويد أو التفسير',
      certificateDesc:
        'كورس التجويد يختص بمخارج الحروف وأحكام التلاوة، والتفسير يتناول شرح المعاني العلمية للآيات. أما العربية لفهم القرآن فتركز على المفردات القرآنية الشائعة وجذور الكلمات والقواعد المبسطة لتفهم الجملة والآية مباشرة.',
      seal: 'الجذور وفهم الآيات',
      feedback: 'تعرّف على الكلمات القرآنية المتكررة وجذورها أثناء قراءتك مباشرة.',
      review: 'طبّق الجذور والقواعد التي تعلمتها على آيات جديدة لقياس تطور فهمك المباشر.',
      liveStep: 'حصص فردية عبر Zoom لتحليل مفردات القرآن الشائعة وجذورها وتراكيب الجمل عمليًا.',
    },
    'modern-standard-arabic': {
      action: 'احجز تقييمًا مجانيًا',
      deliveryVal: 'دروس فردية على Zoom',
      syllabus: 'مادة الدراسة',
      importance: 'قسم المحادثة والتدريب الشفهي بالفصحى الحديثة',
      certificationBadge: 'تدريب شفهي في كل حصة',
      certificateTitle: 'فصحى حديثة عملية — وليست لهجة محلية',
      certificateDesc:
        'يُخصَّص جزء أساسي في كل حصة للاستماع والمحادثة المباشرة بالفصحى الحديثة السليمة المستخدمة في الإعلام والتواصل والدراسة، عبر مواقف يومية عملية وتصحيح شفهي فوري — وليست عامية أو لهجة محلية.',
      seal: 'محادثة فصحى مباشرة',
      feedback: 'استمع وتحدث بصوت مسموع وابنِ طلاقة عملية في مواقف الحياة اليومية.',
      review: 'مارس حوارات يومية حرة وتابع تطور الاستماع والطلاقة الشفهية مع معلمك.',
      liveStep: 'حصص فردية عبر Zoom تركز على المحادثة المباشرة والاستماع بالفصحى مع تصحيح فوري.',
    },
  },
  fr: {
    'arabic-for-beginners': {
      action: 'Réserver une évaluation gratuite',
      deliveryVal: 'Cours individuel sur Zoom',
      syllabus: 'Support de cours',
      certificationBadge: 'Parcours débutant',
      certificateTitle: 'Des lettres à vos premières phrases simples',
      certificateDesc:
        'Conçu pour les vrais débutants sans base préalable. Votre professeur vous guide des lettres, sons et voyelles (harakat) jusqu’à l’assemblage des mots et la lecture-écriture de phrases simples.',
      seal: 'Tuteur débutant 1-à-1',
      feedback: 'Lisez à voix haute, écrivez et gagnez en aisance à chaque cours.',
      review: 'Vérifiez votre lecture et vos premières phrases écrites avec votre professeur à chaque étape.',
      liveStep: 'Cours individuels interactifs sur Zoom mêlant lecture guidée, écriture et correction directe.',
    },
    'quranic-arabic': {
      action: 'Réserver une évaluation gratuite',
      deliveryVal: 'Cours individuel sur Zoom',
      syllabus: 'Support de cours',
      certificationBadge: 'En quoi ce cours diffère',
      certificateTitle: 'Comprendre la langue — distinct du Tajwid et du Tafsir',
      certificateDesc:
        'Le Tajwid travaille la prononciation et les règles de récitation ; le Tafsir étudie l’exégèse approfondie. L’arabe coranique vous donne le vocabulaire fréquent, les racines et la grammaire utile pour comprendre directement les versets.',
      seal: 'Racines et sens',
      feedback: 'Reconnaissez les mots fréquents et leurs racines directement à la lecture.',
      review: 'Appliquez les racines et structures apprises sur de nouveaux versets pour mesurer votre compréhension.',
      liveStep: 'Cours particuliers sur Zoom centrés sur le vocabulaire coranique, les racines et les structures de phrases.',
    },
    'modern-standard-arabic': {
      action: 'Réserver une évaluation gratuite',
      deliveryVal: 'Cours individuel sur Zoom',
      syllabus: 'Support de cours',
      importance: 'Conversation orale et pratique en Fusha moderne',
      certificationBadge: 'Pratique orale dès le 1er cours',
      certificateTitle: 'Arabe Fusha moderne — et non un dialecte local',
      certificateDesc:
        'Chaque séance consacre un temps dédié à l’écoute et à la conversation vivante en arabe littéraire moderne (Fusha) pour les situations du quotidien, les études et les médias — jamais un dialecte régional.',
      seal: 'Conversation en Fusha',
      feedback: 'Écoutez, répondez à l’oral et développez une fluidité naturelle.',
      review: 'Pratiquez des dialogues spontanés et suivez vos progrès en compréhension orale et expression.',
      liveStep: 'Séances individuelles sur Zoom dédiées à l’écoute active et à la conversation en Fusha avec correction directe.',
    },
  },
};

const ISLAMIC_LABELS: Record<'en' | 'ar' | 'fr', Record<IslamicCourse, FoundationOverride>> = {
  en: {
    'islamic-studies-for-beginners': {
      action: 'Book a Free Assessment',
      deliveryVal: 'One-on-one on Zoom',
      syllabus: 'Study material',
      certificationBadge: 'For adult beginners',
      certificateTitle: 'Broad beginner foundation — not specialized Fiqh',
      certificateDesc:
        'Built for adults with zero prior Islamic study. Covers core pillars of faith, daily worship, highlights from the Seerah, and practical ethics in clear everyday language — distinct from dedicated Madhhab Fiqh courses.',
      seal: 'No prerequisites',
      feedback: 'Ask questions freely and build clear, practical knowledge step by step.',
      review: 'Review core concepts with your teacher and choose whether to advance into Fiqh, Creed, or Tafsir.',
      liveStep: 'Interactive 1-on-1 Zoom lessons tailored to adult beginners with clear answers and flexible timing.',
    },
    'prophetic-seerah': {
      action: 'Book a Free Assessment',
      deliveryVal: 'One-on-one on Zoom',
      syllabus: 'Study material',
      certificationBadge: 'Historical scope',
      certificateTitle: 'Makkah, Hijrah, Madinah & Early Islamic History',
      certificateDesc:
        'Covers the Prophetic biography from pre-Islamic Arabia and the Makkan years through the Hijrah and Madinan era, concluding with an introductory overview of the Rightly Guided Caliphs — a defined early scope rather than later centuries.',
      seal: 'Structured timeline',
      feedback: 'Connect historical events to authentic lessons for character and faith.',
      review: 'Summarize key milestones across the Makkan, Madinan, and early post-Prophetic periods with your teacher.',
      liveStep: 'Guided 1-on-1 Zoom sessions tracing authentic Seerah milestones and early historical context.',
    },
    'tafsir-for-beginners': {
      action: 'Book a Free Assessment',
      deliveryVal: 'One-on-one on Zoom',
      syllabus: 'Study material',
      certificationBadge: 'How this course differs',
      certificateTitle: 'Clear verse meanings — distinct from Usul al-Tafsir',
      certificateDesc:
        'This course explains the meanings, themes, and daily guidance of selected surahs and verses in plain language. It is distinct from Quranic Sciences & Tafsir Principles, which focuses on academic rules and methodologies of exegesis.',
      seal: 'Plain-language Tafsir',
      feedback: 'Understand selected surahs clearly and reflect on their practical guidance.',
      review: 'Revisit the core themes and lessons of each surah studied with your teacher.',
      liveStep: 'Live 1-on-1 Zoom study explaining selected surahs and verses clearly with room for discussion.',
    },
  },
  ar: {
    'islamic-studies-for-beginners': {
      action: 'احجز تقييمًا مجانيًا',
      deliveryVal: 'دروس فردية على Zoom',
      syllabus: 'مادة الدراسة',
      certificationBadge: 'مدخل للبالغين',
      certificateTitle: 'تأسيس عام ميسّر — وليس فقهًا متخصصًا',
      certificateDesc:
        'مخصص للبالغين دون اشتراط أي دراسة شرعية سابقة. يجمع أساسيات الإيمان والعبادات ولمحات من السيرة والأخلاق العملية بأسلوب واضح، ويختلف عن مقررات الفقه المذهبي المتخصصة.',
      seal: 'بدون شروط مسبقة',
      feedback: 'اطرح أسئلتك بحرية وابنِ فهمًا عمليًا واضحًا خطوة بخطوة.',
      review: 'راجع المفاهيم الأساسية مع معلمك وحدد إن كنت تود التوسع لاحقًا في الفقه أو العقيدة أو التفسير.',
      liveStep: 'دروس فردية ميسّرة عبر Zoom للبالغين مع مساحة للأسئلة وتنظيم مرن للمواعيد.',
    },
    'prophetic-seerah': {
      action: 'احجز تقييمًا مجانيًا',
      deliveryVal: 'دروس فردية على Zoom',
      syllabus: 'مادة الدراسة',
      certificationBadge: 'حدود الفترة المغطّاة',
      certificateTitle: 'من مكة والهجرة إلى المدينة ومدخل التاريخ المبكر',
      certificateDesc:
        'يغطي المقرر السيرة النبوية من بيئة مكة وبداية الدعوة مرورًا بالهجرة والعهد المدني حتى اكتمال الرسالة، مع مدخل تعريفي للتاريخ الإسلامي المبكر في عصر الخلفاء الراشدين — دون التوسع في الدول والعصور اللاحقة.',
      seal: 'تسلسل تاريخي واضح',
      feedback: 'اربط المحطات النبوية بالدروس العملية في الإيمان والعمل والأخلاق.',
      review: 'لخّص المحطات الكبرى في العهدين المكي والمدني والتاريخ المبكر مع معلمك.',
      liveStep: 'جلسات فردية عبر Zoom لعرض محطات السيرة والتاريخ المبكر بتسلسل واضح وموثّق.',
    },
    'tafsir-for-beginners': {
      action: 'احجز تقييمًا مجانيًا',
      deliveryVal: 'دروس فردية على Zoom',
      syllabus: 'مادة الدراسة',
      certificationBadge: 'الفرق عن أصول التفسير',
      certificateTitle: 'فهم معاني السور — وليس قواعد ومناهج التفسير',
      certificateDesc:
        'يركّز هذا المقرر على شرح معاني سور وآيات مختارة بلغة بسيطة ومباشرة وربطها بالعمل اليومي، ويختلف بوضوح عن كورس «علوم القرآن وأصول التفسير» الذي يدرس قواعد ومناهج المفسرين وأسباب النزول علميًا.',
      seal: 'شرح ميسّر للآيات',
      feedback: 'افهم مقاصد السور المختارة ومعاني آياتها بلغة واضحة ومباشرة.',
      review: 'راجع أبرز الهدايات والمعاني المستفادة من كل سورة درستها مع معلمك.',
      liveStep: 'حصص فردية عبر Zoom لشرح معاني السور والآيات المختارة بلغة مبسطة ونقاش مباشر.',
    },
  },
  fr: {
    'islamic-studies-for-beginners': {
      action: 'Réserver une évaluation gratuite',
      deliveryVal: 'Cours individuel sur Zoom',
      syllabus: 'Support de cours',
      certificationBadge: 'Débutants adultes',
      certificateTitle: 'Base claire pour adultes — distinct du Fiqh spécialisé',
      certificateDesc:
        'Conçu pour les adultes sans étude préalable. Aborde les fondements de la foi, les adorations quotidiennes, des repères de la Sira et l’éthique pratique, sans se substituer à un cours spécialisé de jurisprudence.',
      seal: 'Sans prérequis',
      feedback: 'Posez vos questions librement et avancez à un rythme clair et structuré.',
      review: 'Faites le point sur les acquis essentiels avec votre professeur pour choisir la suite.',
      liveStep: 'Cours particuliers accessibles sur Zoom pour adultes avec échanges directs et horaires flexibles.',
    },
    'prophetic-seerah': {
      action: 'Réserver une évaluation gratuite',
      deliveryVal: 'Cours individuel sur Zoom',
      syllabus: 'Support de cours',
      certificationBadge: 'Période couverte',
      certificateTitle: 'La Mecque, Hégire, Médine et premiers temps de l’Islam',
      certificateDesc:
        'Couvre la biographie prophétique de la période mecquoise à l’Hégire et Médine, suivie d’une introduction aux débuts de l’histoire islamique sous les Califes bien guidés — sans traiter les siècles ultérieurs.',
      seal: 'Chronologie claire',
      feedback: 'Reliez les étapes de la Sira aux enseignements pratiques du quotidien.',
      review: 'Synthétisez les repères majeurs de La Mecque, de Médine et des débuts historiques avec votre professeur.',
      liveStep: 'Séances individuelles sur Zoom suivant la chronologie authentique de la Sira et des débuts historiques.',
    },
    'tafsir-for-beginners': {
      action: 'Réserver une évaluation gratuite',
      deliveryVal: 'Cours individuel sur Zoom',
      syllabus: 'Support de cours',
      certificationBadge: 'Différence méthodologique',
      certificateTitle: 'Sens des sourates — distinct des Principes d’Exégèse',
      certificateDesc:
        'Explique en langage simple le sens, les thèmes et les enseignements de sourates et versets choisis. Se distingue clairement du cours « Sciences du Coran & Principes d’Exégèse », dédié aux règles académiques de l’exégèse.',
      seal: 'Tafsir accessible',
      feedback: 'Comprenez clairement les sourates choisies et leurs enseignements pratiques.',
      review: 'Reprenez les thèmes majeurs et les leçons retenues de chaque sourate étudiée.',
      liveStep: 'Cours individuels sur Zoom dédiés à l’explication claire de sourates et versets choisis.',
    },
  },
};

export default async function CourseDetailPage({ params }: CourseDetailProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = normalizeLocale(locale);

  if (slug === 'seerah') {
    permanentRedirect(localePath(loc, '/programs/prophetic-seerah'));
  }

  // 1. Fetch course from Supabase (deduplicated with generateMetadata via React.cache)
  const dbCourse = await fetchStoredCourse(slug);

  // 2. Fetch static fallback course
  const staticSlug = getStaticSlug(slug);
  const staticCourse = COURSES_DATABASE[loc]?.[staticSlug] || COURSES_DATABASE.en?.[staticSlug];

  let course: CourseDbItem | null = null;

  if (staticCourse) {
    const dbWhatYouLearn = dbCourse?.what_you_learn?.[loc] || dbCourse?.what_you_learn?.en;
    const dbOutcomes = dbCourse?.outcomes?.[loc] || dbCourse?.outcomes?.en;
    const dbStudyPlan = dbCourse?.study_plan?.[loc] || dbCourse?.study_plan?.en;

    course = {
      ...staticCourse,
      title: dbCourse ? (dbCourse.title?.[loc] || dbCourse.title?.en || staticCourse.title) : staticCourse.title,
      tagline: dbCourse ? (dbCourse.short_description?.[loc] || dbCourse.short_description?.en || staticCourse.tagline) : staticCourse.tagline,
      image: dbCourse ? (dbCourse.image_url || staticCourse.image) : staticCourse.image,
      duration: dbCourse ? (dbCourse.duration?.[loc] || dbCourse.duration?.en || staticCourse.duration) : staticCourse.duration,
      importance: dbCourse ? (dbCourse.full_description?.[loc] || dbCourse.full_description?.en || staticCourse.importance) : staticCourse.importance,
      syllabus: dbCourse ? (dbCourse.instructor?.[loc] || dbCourse.instructor?.en || staticCourse.syllabus) : staticCourse.syllabus,
      whatYouLearn: dbWhatYouLearn && dbWhatYouLearn.length > 0 ? dbWhatYouLearn : staticCourse.whatYouLearn,
      outcomes: dbOutcomes && dbOutcomes.length > 0 ? dbOutcomes : staticCourse.outcomes,
      studyPlan: dbStudyPlan && dbStudyPlan.length > 0 ? dbStudyPlan : staticCourse.studyPlan,
    };
  } else if (dbCourse) {
    const track = getTrackFromSlug(dbCourse.slug);
    const dbWhatYouLearn = dbCourse.what_you_learn?.[loc] || dbCourse.what_you_learn?.en || [];
    const dbOutcomes = dbCourse.outcomes?.[loc] || dbCourse.outcomes?.en || [];
    const dbStudyPlan = dbCourse.study_plan?.[loc] || dbCourse.study_plan?.en || [];

    course = {
      title: dbCourse.title?.[loc] || dbCourse.title?.en || '',
      tagline: dbCourse.short_description?.[loc] || dbCourse.short_description?.en || '',
      path: getTrackTitle(track, loc),
      image: dbCourse.image_url || '/images/course_quran.webp',
      duration: dbCourse.duration?.[loc] || dbCourse.duration?.en || '',
      level: loc === 'ar' ? 'تأصيلي' : loc === 'fr' ? 'Fondations' : 'Core',
      syllabus: dbCourse.instructor?.[loc] || dbCourse.instructor?.en || '',
      importance: dbCourse.full_description?.[loc] || dbCourse.full_description?.en || '',
      whatYouLearn: dbWhatYouLearn,
      outcomes: dbOutcomes,
      relatedSlugs: [],
      studyPlan: dbStudyPlan,
    };
  }

  if (!course) {
    notFound();
  }

  const isRtl = loc === 'ar';
  const foundation: FoundationOverride | null = isQuranFoundation(slug)
    ? QURAN_LABELS[loc]
    : isArabicFoundation(slug)
      ? ARABIC_LABELS[loc][slug]
      : isIslamicFoundation(slug)
        ? ISLAMIC_LABELS[loc][slug]
        : null;
  const labels = { ...LABELS_BY_LOCALE[loc], ...foundation };
  const fallbackTrack = getTrackFromSlug(slug);
  const bookingTrack =
    getBookingTrackForSlug(slug) ??
    (fallbackTrack === 'arabic' ? 'arabic' : fallbackTrack === 'islamic' ? 'islamic' : 'quran');
  const courseBookingHref = localePath(
    loc,
    buildCourseBookingHref({ slug, track: bookingTrack, title: course.title }),
  );

  const steps = [
    {
      num: '01',
      title: isRtl ? 'جلسة تقييم مجانية' : loc === 'fr' ? 'Évaluation Gratuite' : 'Free Assessment',
      desc: isRtl
        ? 'جلسة تعارف وتقييم مستوى عبر زووم لتحديد منطلق الدراسة وأهدافك.'
        : loc === 'fr'
          ? 'Une séance Zoom pour évaluer votre niveau et planifier vos objectifs.'
          : 'A Zoom session to evaluate your current level and map your study targets.',
    },
    {
      num: '02',
      title: isRtl ? 'اختيار المعلم والجدول' : loc === 'fr' ? 'Tuteur & Horaires' : 'Tutor & Schedule Match',
      desc: isRtl
        ? 'تنسيق كامل للمواعيد واختيار المعلم الأزهري المجاز الأنسب لأهدافك ولغتك.'
        : loc === 'fr'
          ? 'Choisissez vos horaires hebdomadaires et soyez mis en relation avec le tuteur adapté.'
          : 'Select your ideal weekly hours and match with the certified Azhari scholar suited to you.',
    },
    {
      num: '03',
      title: isRtl ? 'حصص فردية مباشرة' : loc === 'fr' ? 'Classes Privées en Direct' : 'Private Live Classes',
      desc: foundation?.liveStep ?? (isRtl
        ? 'تلقٍ مباشر وصيانة للسند عبر غرف زووم خاصة، مع مرونة تامة في التعديل.'
        : loc === 'fr'
          ? 'Transmission directe et interactive via Zoom avec une flexibilité totale.'
          : 'Direct traditional transmission in private 1-on-1 sessions with flexible scheduling.'),
    },
    {
      num: '04',
      title: isRtl ? 'متابعة واختبارات' : loc === 'fr' ? 'Suivi & Évaluation' : 'Tracking & Evaluation',
      desc: foundation?.review ?? (isRtl
        ? 'تقارير أداء دورية واختبارات شفهية للحصول على الإجازة أو الشهادة المعتمدة.'
        : loc === 'fr'
          ? 'Rapports périodiques et examens finaux menant à une certification ou Ijaza.'
          : 'Periodic reports, oral reviews, and traditional exams culminating in verified Ijazat.'),
    },
  ];

  const relatedCourses = (course.relatedSlugs || [])
    .map((relSlug) => {
      const staticRelSlug = getStaticSlug(relSlug);
      return {
        slug: relSlug,
        data: COURSES_DATABASE[loc]?.[staticRelSlug] || COURSES_DATABASE.en?.[staticRelSlug],
      };
    })
    .filter((item) => item.data !== undefined);

  const heroImageSrc = resolveOptimizedImage(course.image, '/images/course_quran.webp');
  const isCampaignCourse = slug === 'quran-tajweed' || slug === 'quran-memorization';
  const tuition = isCampaignCourse ? await getPublicTuition() : null;
  const offer = campaignOfferCopy(loc);
  const trialBookingHref = isCampaignCourse ? campaignBookingHref(courseBookingHref) : courseBookingHref;
  const startingPrice = tuition ? formatUsd(tuition['30'].starter) : null;
  const campaignTaglines = {
    'quran-tajweed': {
      en: 'Learn Tajweed rules online in one-to-one Zoom lessons. Practise articulation points (makharij), recite to your teacher and apply each correction.',
      ar: 'تعلّم أحكام التجويد عن بُعد في دروس فردية عبر زووم، وتدرّب على مخارج الحروف وطبّق التصحيحات مع معلمك.',
      fr: 'Apprenez les règles du tajwid en ligne, en cours individuels sur Zoom. Travaillez les points d’articulation et appliquez les corrections de votre professeur.',
    },
    'quran-memorization': {
      en: 'Online Hifz classes on Zoom with an Al-Azhar scholar. Personal memorization, revision and Isnad guidance.',
      ar: 'دروس حفظ القرآن فرديًا عبر زووم مع معلم أزهري. خطة مخصصة للحفظ والمراجعة والإرشاد إلى مسار الإسناد.',
      fr: 'Cours de hifz en ligne sur Zoom avec un enseignant d’Al-Azhar. Mémorisation, révision et conseils sur l’isnad.',
    },
  } as const;
  const heroTagline = slug === 'quran-tajweed' || slug === 'quran-memorization'
    ? campaignTaglines[slug][loc] : course.tagline;
  const faqLabels = {
    en: { title: 'Academic FAQs', level: 'What level is required for this course?', material: 'What study material is used?', delivery: 'How are the lessons delivered?', duration: 'What is the course duration?', assessment: 'How do I get started?', price: 'How much does it cost?' },
    ar: { title: 'الأسئلة الشائعة', level: 'ما المستوى المطلوب لهذا المقرر؟', material: 'ما المادة الدراسية المعتمدة؟', delivery: 'كيف تُقدّم الدروس؟', duration: 'ما مدة المقرر؟', assessment: 'كيف أبدأ الدراسة؟', price: 'ما تكلفة الدراسة؟' },
    fr: { title: 'Questions académiques', level: 'Quel niveau est requis pour ce cours ?', material: 'Quel support de cours est utilisé ?', delivery: 'Comment se déroulent les cours ?', duration: 'Quelle est la durée du cours ?', assessment: 'Comment commencer ?', price: 'Quel est le tarif ?' },
  }[loc];
  const priceText = startingPrice
    ? loc === 'ar' ? `ابتداءً من ${startingPrice} شهريًا · حصة تجريبية مجانية`
      : loc === 'fr' ? `Dès ${startingPrice}/mois · Cours d’essai gratuit`
      : `From ${startingPrice}/month · Free trial class`
    : null;
  const courseFaqs = [
    { q: faqLabels.level, a: course.level },
    { q: faqLabels.material, a: course.syllabus },
    { q: faqLabels.delivery, a: labels.deliveryVal },
    { q: faqLabels.duration, a: course.duration },
    { q: faqLabels.assessment, a: steps[0].desc },
    ...(slug === 'quran-memorization' ? [{
      q: loc === 'ar' ? 'كيف تتم متابعة الحفظ ومسار الإسناد؟' : loc === 'fr' ? 'Comment suivre la mémorisation et le parcours d’isnad ?' : 'How are memorization and the Isnad pathway assessed?',
      a: QURAN_LABELS[loc].certificateDesc,
    }] : []),
    ...(priceText ? [{ q: faqLabels.price, a: priceText, pricing: true }] : []),
  ].filter(item => item.a?.trim());

  return (
    <article className={`relative min-h-screen bg-[#FDFAF3] text-midnight overflow-x-clip selection:bg-gold-hi/30 ${['islamic-studies-for-beginners', 'quran-memorization', 'quran-tajweed'].includes(slug) ? 'campaign-program-detail' : ''}`}>
      {/* ── SECTION 1: COMPACT PRESTIGE HERO (FITS CLEANLY IN ONE SCREEN ON DEEP MIDNIGHT) ── */}
      <section className="relative pt-24 lg:pt-28 pb-12 lg:pb-16 bg-[#091521] text-parchment border-b border-gold-hi/25 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#101E35] to-[#091521] pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:70px_70px] opacity-[0.05] filter invert pointer-events-none" aria-hidden="true" />
        <MotionLoop className="absolute -left-20 top-10 w-80 h-80 bg-[#D4A843]/[0.11] rounded-full blur-[110px] animate-soft-pulse pointer-events-none" aria-hidden="true" />
        <MotionLoop className="absolute right-10 -bottom-20 w-80 h-80 bg-[#3A68B8]/[0.16] rounded-full blur-[110px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

        <div className="pf-wrap relative z-10 text-start">
          {/* Compact Back Navigation */}
          <div className="mb-4 lg:mb-5">
            <Link
              href={localePath(loc, '/programs')}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#D4A843] hover:text-[#FDFAF3] transition-colors duration-200 group"
            >
              <span className="w-7 h-7 rounded-full border border-[#D4A843]/35 bg-white/[0.06] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                {isRtl ? (
                  <ChevronRight size={14} className="text-[#D4A843]" aria-hidden="true" />
                ) : (
                  <ChevronLeft size={14} className="text-[#D4A843]" aria-hidden="true" />
                )}
              </span>
              <span className={isRtl ? 'font-cairo' : 'font-dm'}>{labels.back}</span>
            </Link>
          </div>

          {/* Frosted Midnight Hero Frame */}
          <div
            className="glass-dark-card border border-[#D4A843]/30 rounded-[1.75rem] lg:rounded-[2rem] p-4 sm:p-6 lg:p-8 relative overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.42)]"
          >
            {/* Fine ornamental corners */}
            <div className="absolute top-3.5 left-3.5 w-5 h-5 border-t border-l border-[#D4A843]/35 pointer-events-none" aria-hidden="true" />
            <div className="absolute top-3.5 right-3.5 w-5 h-5 border-t border-r border-[#D4A843]/35 pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-3.5 left-3.5 w-5 h-5 border-b border-l border-[#D4A843]/35 pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-3.5 right-3.5 w-5 h-5 border-b border-r border-[#D4A843]/35 pointer-events-none" aria-hidden="true" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-x-9 lg:gap-y-4 items-center">
              {/* 1. Track Tag Pill: Centered first on mobile, top of primary column on desktop */}
              <div className="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1 flex justify-center lg:justify-start">
                <span
                  className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-bold px-3.5 py-1.5 rounded-full border border-[#D4A843]/35 bg-[#D4A843]/12 text-[#D4A843] ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  <BookOpen size={12} aria-hidden="true" />
                  <span>{course.path}</span>
                </span>
              </div>

              {/* 2. Framed Manuscript Image: Second (below centered tag) on mobile, side column on desktop */}
              <div className="order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center w-full">
                <div className="relative w-full h-[220px] sm:h-[300px] lg:h-[390px] rounded-[1.5rem] lg:rounded-[1.75rem] p-2 sm:p-2.5 bg-gradient-to-br from-[#D4A843]/25 via-white/[0.06] to-transparent border border-[#D4A843]/30 shadow-[0_22px_54px_rgba(0,0,0,0.48)] group">
                  <div className="relative w-full h-full rounded-[1.15rem] lg:rounded-[1.35rem] overflow-hidden bg-[#091521]">
                    <Image
                      src={heroImageSrc}
                      alt={course.imageAlt || course.title}
                      fill
                      preload
                      fetchPriority="high"
                      sizes="(max-width: 1024px) 92vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091521]/80 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
                    {isCampaignCourse && (
                      <div className="absolute start-2 end-2 bottom-2 sm:start-3 sm:end-3 sm:bottom-3 lg:end-16 flex">
                        <CampaignTeacherBadge locale={loc} />
                      </div>
                    )}
                    <div className={`absolute right-3.5 bottom-3.5 rtl:right-auto rtl:left-3.5 sm:right-4 sm:bottom-4 sm:rtl:left-4 w-9 h-9 sm:w-11 sm:h-11 opacity-80 pointer-events-none ${isCampaignCourse ? 'hidden lg:block' : ''}`}>
                      <Image
                        src="/logo-new.webp"
                        alt=""
                        aria-hidden="true"
                        width={44}
                        height={44}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Title, Tagline, 2×2 Metadata Cards & Full-Width Mobile CTAs */}
              <div className="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2 flex flex-col gap-3 lg:gap-4">
                <div>
                  <h1
                    className={`pf-type-h1 max-lg:text-[clamp(1.45rem,6.4vw,1.75rem)]! text-[#FDFAF3] font-bold leading-tight text-center lg:text-start ${
                      isRtl ? 'font-amiri' : 'font-cormorant'
                    }`}
                  >
                    {slug === 'quran-memorization' && loc === 'en' ? 'Quran Memorization (Hifz)' : course.title}
                  </h1>
                </div>

                <div>
                  <p
                    className={`text-[14.5px] md:text-[15px] text-[#F2ECD8]/88 max-w-xl mx-auto lg:mx-0 leading-relaxed text-center lg:text-start ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {heroTagline}
                  </p>
                </div>

                {/* Primary Hero Actions: Full-width stacked on mobile, inline on desktop */}
                <div className="order-1 lg:order-2">
                  {isCampaignCourse && (
                    <div className="mb-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-center lg:text-start">
                      <p className="text-sm font-semibold text-[#E9C66C]">{offer.headline}</p>
                      {priceText && (
                        <div className={`flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-[12.5px] leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          <span aria-hidden="true" className="hidden lg:inline text-[#D4A843]/60">·</span>
                          <span className="font-semibold text-[#E9C66C]">{priceText.split(' · ')[0]}</span>
                          <span aria-hidden="true" className="lg:hidden text-[#D4A843]/60">·</span>
                          <span className="lg:hidden text-[#FDFAF3]/85">{priceText.split(' · ')[1]}</span>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="flex flex-col lg:flex-row lg:flex-wrap items-stretch lg:items-center gap-2.5 lg:gap-3 lg:pt-2">
                    <Link
                      data-campaign-hero-booking={isCampaignCourse ? 'true' : undefined}
                      href={trialBookingHref}
                      className={`btn-gold pf-control w-full lg:w-auto justify-center max-w-full whitespace-normal text-center rounded-full uppercase tracking-wider font-bold hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 ${
                        isRtl ? 'font-cairo' : 'font-dm'
                      }`}
                    >
                      <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0" />
                      <span>{isCampaignCourse ? offer.trial : (foundation?.action ?? labels.heroCta)}</span>
                      {isRtl ? <ArrowLeft size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
                    </Link>

                    <Link
                      href={localePath(loc, '/contact')}
                      className={`pf-control w-full lg:w-auto justify-center rounded-full border border-[#D4A843]/45 bg-white/[0.06] text-[#FDFAF3] hover:border-[#D4A843] hover:bg-[#D4A843]/15 font-semibold transition-all duration-300 ${
                        isRtl ? 'font-cairo' : 'font-dm'
                      }`}
                    >
                      <span>{labels.contactBtn}</span>
                    </Link>
                  </div>
                  {priceText && (
                    <div className={`mt-2.5 flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-[12.5px] leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      <Link href={isCampaignCourse ? '#campaign-plans' : localePath(loc, '/pricing')} className="inline-flex min-h-6 items-center gap-1 font-semibold text-[#E9C66C] hover:text-[#FDFAF3] hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C66C]">
                        {loc === 'ar' ? 'الخطط والأسعار' : loc === 'fr' ? 'Voir les tarifs' : 'View plans'}
                        {isRtl ? <ArrowLeft size={12} aria-hidden="true" /> : <ArrowRight size={12} aria-hidden="true" />}
                      </Link>
                    </div>
                  )}
                </div>

                {/* 2×2 Metadata Grid — Full Legible Text, Zero Truncation */}
                <div className="order-2 lg:order-1">
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1 text-start">
                    <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border border-[#D4A843]/22 bg-white/[0.04] rounded-2xl hover:border-[#D4A843]/50 transition-colors">
                      <span className={`block text-[11px] uppercase tracking-wider text-[#D4A843] font-bold mb-0.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {labels.duration}
                      </span>
                      <span className={`block text-[13px] sm:text-[13.5px] text-[#FDFAF3] font-semibold leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {course.duration}
                      </span>
                    </div>

                    <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border border-[#D4A843]/22 bg-white/[0.04] rounded-2xl hover:border-[#D4A843]/50 transition-colors">
                      <span className={`block text-[11px] uppercase tracking-wider text-[#D4A843] font-bold mb-0.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {labels.level}
                      </span>
                      <span className={`block text-[13px] sm:text-[13.5px] text-[#FDFAF3] font-semibold leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {course.level}
                      </span>
                    </div>

                    <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border border-[#D4A843]/22 bg-white/[0.04] rounded-2xl hover:border-[#D4A843]/50 transition-colors">
                      <span className={`block text-[11px] uppercase tracking-wider text-[#D4A843] font-bold mb-0.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {labels.syllabus}
                      </span>
                      <span className={`block text-[13px] sm:text-[13.5px] text-[#FDFAF3] font-semibold leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {course.syllabus}
                      </span>
                    </div>

                    <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border border-[#D4A843]/22 bg-white/[0.04] rounded-2xl hover:border-[#D4A843]/50 transition-colors">
                      <span className={`block text-[11px] uppercase tracking-wider text-[#D4A843] font-bold mb-0.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {labels.delivery}
                      </span>
                      <span className={`block text-[13px] sm:text-[13.5px] text-[#FDFAF3] font-semibold leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {labels.deliveryVal}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none" aria-hidden="true">
          <MotionLoop className="w-full h-full bg-gradient-to-r from-transparent via-gold-hi/55 via-white/75 via-gold-hi/55 to-transparent bg-[length:200%_100%] animate-gold-shimmer" />
        </div>
      </section>

      {isCampaignCourse && <CampaignSocialProof locale={loc} />}
      {tuition && <CampaignPricing locale={loc} tuition={tuition} bookingHref={trialBookingHref} />}

      {/* ── SECTION 2: BALANCED 2-ROW EDITORIAL & CURRICULUM CARDS (ZERO LOPSIDED VOIDS) ── */}
      <section className="py-14 lg:py-16 bg-[#FDFAF3] border-b border-gold-muted/15 relative z-10 text-start">
        <div className="pf-wrap space-y-6">
          {/* ROW 1: Scholarly Importance (7 cols) + Certification & Isnad Card (5 cols) — Balanced Height */}
          <MotionStagger className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Scholarly Importance Card */}
            <MotionItem className="lg:col-span-7 flex">
              <div className="w-full p-6 lg:p-7 bg-white border border-gold-muted/20 rounded-3xl shadow-sm flex flex-col justify-between relative overflow-hidden">
                <div>
                  <div className="flex items-center gap-3 pb-3.5 mb-5 border-b border-gold-muted/15">
                    <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                      <Compass className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h2 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                      {labels.importance}
                    </h2>
                  </div>

                  <p className={`text-[14.5px] md:text-[15px] text-[#3A332A] leading-relaxed border-s-2 border-[#D4A843] ps-4 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                    {course.importance}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gold-muted/15 flex flex-wrap items-center justify-between gap-3">
                  <span className={`text-[12px] font-bold uppercase tracking-wider text-[#7A5C12] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {isRtl ? 'هيئة تدريس من خريجي الأزهر' : loc === 'fr' ? 'Supervision Académique Al-Azhar' : 'AL-AZHAR GRADUATE FACULTY'}
                  </span>
                  <span className={`text-[12px] font-semibold text-[#4A4035] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {course.duration} · {course.level}
                  </span>
                </div>
              </div>
            </MotionItem>

            {/* Academic Certification & Isnad Card (Midnight Glass) */}
            <MotionItem className="lg:col-span-5 flex">
              <div className="w-full bg-[#091521] text-parchment border border-gold-hi/30 rounded-3xl p-6 lg:p-7 relative overflow-hidden shadow-xl flex flex-col justify-between group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
                <MotionLoop className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#D4A843]/12 blur-3xl animate-soft-pulse pointer-events-none" aria-hidden="true" />

                <div className="relative z-10">
                  <span
                    className={`inline-block text-[11px] uppercase tracking-wider font-bold text-[#D4A843] border border-[#D4A843]/35 bg-[#D4A843]/12 px-3 py-1 rounded-full mb-3 ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {labels.certificationBadge}
                  </span>

                  <h3 className={`pf-type-h3 font-bold text-[#FDFAF3] mb-2 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {labels.certificateTitle}
                  </h3>
                  <p className={`text-[13.5px] text-[#F2ECD8]/85 leading-relaxed mb-5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {labels.certificateDesc}
                  </p>
                </div>

                <div className="relative z-10 space-y-4">
                  {/* Ornamental Ijaza Seal Box */}
                  <div className="border border-[#D4A843]/30 rounded-2xl p-4 bg-white/[0.04] backdrop-blur-md text-center">
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#D4A843] font-bold font-dm mb-1">
                      {foundation?.seal ?? 'ACADEMY SANAD LICENSE'}
                    </span>
                    <span dir={foundation ? undefined : "rtl"} className="block text-[16px] font-amiri text-[#FDFAF3] font-bold">
                      {foundation?.feedback ?? 'شهادة إجازة بالسند المتصل'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <div className="w-8 h-8 rounded-full border border-[#D4A843]/35 bg-[#D4A843]/12 flex items-center justify-center text-[#D4A843] shrink-0">
                      <Award size={15} aria-hidden="true" />
                    </div>
                    <span className={`text-[12px] text-[#F2ECD8]/90 font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {foundation?.deliveryVal ?? (isRtl ? 'مستند بالتلقي الشفهي المباشر' : loc === 'fr' ? 'Certifié par récitation orale directe' : 'Verified via Direct Oral Recitation')}
                    </span>
                  </div>
                </div>
              </div>
            </MotionItem>
          </MotionStagger>

          {/* ROW 2: Core Curriculum Breakdown (7 cols) + Key Learning Outcomes (5 cols) — Balanced Grid */}
          {((course.whatYouLearn && course.whatYouLearn.length > 0) || (course.outcomes && course.outcomes.length > 0)) && (
            <MotionStagger className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {course.whatYouLearn && course.whatYouLearn.length > 0 && (
                <MotionItem className="lg:col-span-7 flex">
                  <div className="w-full bg-white border border-gold-muted/20 rounded-3xl p-6 lg:p-7 shadow-sm">
                    <div className="flex items-center gap-3 pb-3.5 mb-5 border-b border-gold-muted/15">
                      <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h2 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                        {labels.learnTitle}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {course.whatYouLearn.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FDFAF3] border border-gold-muted/20 hover:border-gold/55 hover:bg-white transition-all duration-300 group"
                        >
                          <span className="w-7 h-7 rounded-full bg-white border border-gold-muted/30 flex items-center justify-center text-[12px] text-[#7A5C12] font-bold shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-[#091521] group-hover:text-[#D4A843] group-hover:border-[#091521]">
                            {idx + 1}
                          </span>
                          <span className={`text-[13.5px] text-[#3A332A] leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </MotionItem>
              )}

              {course.outcomes && course.outcomes.length > 0 && (
                <MotionItem className="lg:col-span-5 flex">
                  <div className="w-full bg-white border border-gold-muted/20 rounded-3xl p-6 lg:p-7 shadow-sm">
                    <div className="flex items-center gap-3 pb-3.5 mb-5 border-b border-gold-muted/15">
                      <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                        <Award className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h2 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                        {labels.outcomesTitle}
                      </h2>
                    </div>

                    <ul className="space-y-4">
                      {course.outcomes.map((out, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-start group">
                          <span className="w-6 h-6 rounded-full bg-gold/12 border border-gold/30 text-[#7A5C12] flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110">
                            <Check size={12} className="stroke-[3]" aria-hidden="true" />
                          </span>
                          <div>
                            <span className={`block text-[14px] font-bold text-midnight leading-snug mb-0.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              {out.title}
                            </span>
                            <p className={`text-[13px] text-[#4A4035] leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              {out.desc}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </MotionItem>
              )}
            </MotionStagger>
          )}
        </div>
      </section>

      {/* ── SECTION 3: VISUAL STUDY ROADMAP (MIDNIGHT GLASS TIMELINE) ── */}
      {course.studyPlan && course.studyPlan.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#091521] text-parchment relative z-10 border-b border-gold-hi/20 overflow-hidden text-start">
          <div className="absolute inset-0 bg-gradient-to-b from-[#091521] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:70px_70px] opacity-[0.05] filter invert pointer-events-none" aria-hidden="true" />
          <MotionLoop className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-[#D4A843]/[0.09] rounded-full blur-[120px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

          <div className="pf-wrap relative z-10">
            <MotionStagger className="text-center mb-12 space-y-2.5">
              <MotionItem>
                <span className={`pf-type-micro uppercase tracking-[0.2em] text-[#D4A843] font-bold block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {labels.milestone}
                </span>
              </MotionItem>
              <MotionItem>
                <h2 className={`pf-type-h2 text-[#FDFAF3] font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {labels.studyPlanTitle}
                </h2>
              </MotionItem>
              <MotionItem>
                <p className={`text-[14px] md:text-[15px] text-[#F2ECD8]/85 max-w-2xl mx-auto leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {labels.studyPlanDesc}
                </p>
              </MotionItem>
            </MotionStagger>

            {/* Clean Responsive 2-Column Roadmap Cards */}
            <MotionStagger className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {course.studyPlan.map((step, idx) => (
                <MotionItem key={idx} className="flex">
                  <div className="campaign-deferred-card campaign-roadmap-card w-full glass-dark-card border border-[#D4A843]/28 hover:border-[#D4A843]/65 rounded-2xl p-5 lg:p-6 relative overflow-hidden transition-all duration-300 group hover:-translate-y-1 shadow-lg">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#D4A843] text-[#091521] flex items-center justify-center font-bold font-dm text-[14px] shrink-0 shadow-sm">
                        0{idx + 1}
                      </div>
                      <div className="min-w-0">
                        <span className={`inline-block text-[11px] uppercase tracking-wider text-[#D4A843] font-bold mb-1 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {labels.milestone} 0{idx + 1}
                        </span>
                        <h3 className={`pf-type-h3 font-bold text-[#FDFAF3] mb-1.5 group-hover:text-[#D4A843] transition-colors ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                          {step.title}
                        </h3>
                        <p className={`text-[13.5px] text-[#F2ECD8]/85 leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </section>
      )}

      {/* ── SECTION 4: HOW THE ACADEMY WORKS (4-STEP PEDAGOGY) ── */}
      <section className="py-14 lg:py-16 bg-[#FDFAF3] relative z-10 border-b border-gold-muted/15 text-center">
        <div className="pf-wrap">
          <MotionStagger className="mb-10">
            <MotionItem>
              <span className={`pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {isRtl ? 'نظام ومنهجية التلقي' : loc === 'fr' ? 'NOTRE PÉDAGOGIE' : 'OUR PEDAGOGY'}
              </span>
            </MotionItem>
            <MotionItem>
              <h2 className={`pf-type-h2 text-midnight font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {labels.howItWorks}
              </h2>
            </MotionItem>
          </MotionStagger>

          <MotionStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-start">
            {steps.map((st, idx) => (
              <MotionItem key={idx} className="flex">
                <div className="campaign-deferred-card campaign-pedagogy-card w-full bg-white border border-gold-muted/20 rounded-2xl p-5 flex flex-col justify-between group hover:border-gold hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/25 text-[#7A5C12] flex items-center justify-center font-bold text-[13px] shrink-0 transition-colors duration-300 group-hover:bg-[#091521] group-hover:text-[#D4A843]">
                        <span className="font-dm">{st.num}</span>
                      </div>
                      <h3 className={`text-[15px] font-bold text-midnight leading-snug group-hover:text-[#7A5C12] transition-colors ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {st.title}
                      </h3>
                    </div>
                    <p className={`text-[13.5px] text-[#4A4035] leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {st.desc}
                    </p>
                  </div>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* ── SECTION 5: RELATED COURSES ── */}
      {relatedCourses.length > 0 && (
        <section className="py-14 lg:py-16 bg-[#FAF6EC] border-b border-gold-muted/15 relative z-10 text-center">
          <div className="pf-wrap">
            <MotionStagger className="mb-10">
              <MotionItem>
                <span className={`pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {isRtl ? 'سلسلة الترقي المعرفي' : loc === 'fr' ? 'CURSUS COMPLÉMENTAIRES' : 'COMPLEMENTARY PATHS'}
                </span>
              </MotionItem>
              <MotionItem>
                <h2 className={`pf-type-h2 text-midnight font-bold mb-2.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {labels.relatedTitle}
                </h2>
              </MotionItem>
              <MotionItem>
                <p className={`text-[14px] md:text-[15px] text-[#4A4035] max-w-2xl mx-auto leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {labels.relatedDesc}
                </p>
              </MotionItem>
            </MotionStagger>

            <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 text-start">
              {relatedCourses.map((rel, idx) => {
                if (!rel.data) return null;
                const relCourseIcon = getCourseIcon(rel.data.path);
                const relImageSrc = resolveOptimizedImage(rel.data.image, '/images/course_quran.webp');
                return (
                  <MotionItem key={idx} className="flex">
                    <div className="campaign-deferred-card campaign-related-card w-full bg-white border border-gold-muted/20 rounded-3xl shadow-sm hover:border-gold hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-between">
                      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20 z-20" aria-hidden="true" />

                      <div>
                        <div className="relative h-44 w-full overflow-hidden bg-[#091521]">
                          <Image
                            src={relImageSrc}
                            alt={rel.data.imageAlt || rel.data.title}
                            fill
                            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 30vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-midnight/20 to-transparent pointer-events-none" aria-hidden="true" />
                          <span className="absolute top-3.5 left-3.5 rtl:left-auto rtl:right-3.5 text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-[#D4A843]/35 bg-[#091521]/85 backdrop-blur-sm text-[#D4A843] font-dm z-10">
                            {rel.data.path}
                          </span>
                        </div>

                        <div className="p-5">
                          <div className="flex items-start justify-between gap-3 mb-1.5">
                            <h3
                              className={`pf-type-h3 text-midnight font-bold leading-snug group-hover:text-[#7A5C12] transition-colors ${
                                isRtl ? 'font-amiri' : 'font-cormorant'
                              }`}
                            >
                              {rel.data.title}
                            </h3>
                            <div className="p-2 bg-gold/10 rounded-xl border border-gold/20 shrink-0">
                              {relCourseIcon}
                            </div>
                          </div>

                          <p className={`text-[13.5px] text-[#4A4035] leading-relaxed mb-4 line-clamp-2 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {rel.data.tagline}
                          </p>

                          <div className="grid grid-cols-2 gap-2 py-2.5 px-3 border-t border-b border-gold-muted/15 bg-[#FDFAF3] rounded-xl text-start">
                            <div>
                              <span className="block text-[10px] uppercase tracking-wider text-[#4A4035] font-bold font-dm">
                                {labels.duration}
                              </span>
                              <span className={`block text-[12.5px] text-[#7A5C12] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                                {rel.data.duration}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[10px] uppercase tracking-wider text-[#4A4035] font-bold font-dm">
                                {labels.level}
                              </span>
                              <span className={`block text-[12.5px] text-midnight font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                                {rel.data.level}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-5 pb-5 flex items-center justify-between gap-3">
                        <Link
                          href={localePath(loc, `/programs/${rel.slug}`)}
                          className={`pf-control rounded-full border border-gold-muted/35 bg-[#FDFAF3] text-midnight hover:border-gold hover:text-[#7A5C12] font-bold transition-all duration-300 ${
                            isRtl ? 'font-cairo' : 'font-dm'
                          }`}
                        >
                          <span>{labels.relatedBtn}</span>
                          {isRtl ? (
                            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                          ) : (
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          )}
                        </Link>

                        <Image
                          src="/logo-new.webp"
                          alt=""
                          aria-hidden="true"
                          width={36}
                          height={36}
                          className="w-9 h-9 object-contain opacity-80 group-hover:opacity-100 transition-opacity shrink-0"
                        />
                      </div>
                    </div>
                  </MotionItem>
                );
              })}
            </MotionStagger>
          </div>
        </section>
      )}

      {courseFaqs.length > 0 && (
        <section className="bg-white py-14 lg:py-16 border-b border-gold-muted/15">
          <div className="pf-wrap">
            <div className="max-w-3xl mx-auto">
              <h2 className={`pf-type-h2 text-midnight font-bold text-center mb-8 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>{faqLabels.title}</h2>
              <div className="space-y-3.5">
                {courseFaqs.map(faq => (
                  <details key={faq.q} className="group border border-gold-muted/20 rounded-2xl overflow-hidden bg-[#FDFAF3] hover:border-gold/45 transition-colors">
                    <summary className={`cursor-pointer list-none flex items-center justify-between gap-3 px-5 py-4 text-start font-bold text-midnight pf-type-label focus-visible:outline-2 focus-visible:outline-gold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {faq.q}<span aria-hidden="true" className="text-[#7A5C12] shrink-0 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <div className={`px-5 py-4 border-t border-gold-muted/15 bg-white text-[#3A332A] pf-type-caption ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {'pricing' in faq ? <Link href={isCampaignCourse ? '#campaign-plans' : localePath(loc, '/pricing')} className="underline underline-offset-4">{faq.a}</Link> : faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION 6: HIGH-CONVERSION CTA CARD (DEEP MIDNIGHT GLASS) ── */}
      <section className="py-14 lg:py-16 bg-[#FDFAF3] relative z-10 text-center">
        <div className="pf-wrap">
          <MotionReveal>
            <div className="bg-[#091521] text-parchment border border-gold-hi/35 rounded-[2rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted via-gold-hi to-gold-muted opacity-85" aria-hidden="true" />
              <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:80px_80px] opacity-[0.04] filter invert pointer-events-none" aria-hidden="true" />
              <MotionLoop className="absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full bg-[#D4A843]/12 blur-[90px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

              <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <div className="w-14 h-14 mx-auto rounded-2xl glass-dark-card border border-[#D4A843]/40 flex items-center justify-center text-[#D4A843] shadow-[0_8px_28px_rgba(212,168,67,0.18)]">
                  <ManuscriptOpenSvg className="w-7 h-7" />
                </div>

                <div className="space-y-3">
                  <h2 className={`pf-type-h2 text-[#FDFAF3] font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {labels.ctaTitle}
                  </h2>
                  <p className={`text-[14.5px] md:text-[15px] text-[#F2ECD8]/88 leading-relaxed max-w-xl mx-auto ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {labels.ctaDesc}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-1">
                  <Link
                    href={trialBookingHref}
                    className={`btn-gold pf-control max-w-full whitespace-normal text-center rounded-full uppercase tracking-wider font-bold hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0" />
                    <span>{isCampaignCourse ? offer.trial : (foundation?.action ?? labels.ctaBtn)}</span>
                    {isRtl ? <ArrowLeft size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
                  </Link>

                  <Link
                    href={localePath(loc, '/contact')}
                    className={`pf-control rounded-full border border-gold-hi/50 bg-white/[0.06] backdrop-blur-md text-[#D4A843] hover:bg-gold-hi/15 font-bold transition-all duration-300 hover:scale-[1.03] ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    <span>{labels.contactBtn}</span>
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </article>
  );
}
