'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import React, { Suspense, useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from '@/components/ui/PublicLink';
import Image from 'next/image';
import CampaignTeacherBadge from '@/components/sections/CampaignTeacherBadge';
import CampaignPricing from '@/components/sections/CampaignPricing';
import { campaignBookingHref, campaignOfferCopy } from '@/lib/campaign-offer';
import type { Tuition } from '@/lib/pricing';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Award, BookOpen, CheckCircle2, ChevronDown,
  ArrowRight, ArrowLeft, Book, Users, Star, GraduationCap,
  HelpCircle, Layers, ShieldCheck, Mail,
  Scale, Languages, Shield, Compass, Feather,
} from 'lucide-react';
import { ManuscriptOpenSvg } from '@/components/ui/AcademyIcons';
import ParallaxBackground from '@/components/ui/ParallaxBackground';
import { QURAN_COURSE_ORDER, isCombinedCourse, quranCourse } from '@/lib/quran-courses';
import { ARABIC_COURSE_ORDER, isArabicFoundation, arabicCourse } from '@/lib/arabic-courses';
import { ISLAMIC_COURSE_ORDER, isIslamicFoundation, islamicCourse } from '@/lib/islamic-courses';
import { localePath } from '@/lib/seo';
import { buildCourseBookingHref, getBookingTrackForSlug } from '@/lib/course-routing';
import { buildCourseItemListNode, serializeJsonLd } from '@/lib/schema';
import { resolveOptimizedImage } from '@/lib/images';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const COURSE_SLUG_MAP: Record<string, string> = {
  // Quran Arabic
  'علم القراءات العشر المتواترة': '10-qiraat',
  'متن الشاطبية والدرة في القراءات': 'shatibiyyah-durrah',
  'رسم المصحف العثماني وضبطه': 'mushaf-script',
  'علوم القرآن وأصول التفسير': 'quranic-sciences-tafsir',
  'علم الوقف والابتداء في التلاوة': 'waqf-ibtida',
  
  // Quran French
  'Les Dix Lectures Mutawatir': '10-qiraat',
  'Matn al-Shatibiyyah & al-Durrah': 'shatibiyyah-durrah',
  'Orthographe Coranique (Rasm Uthmani)': 'mushaf-script',
  "Sciences du Coran & Principes d'Exégèse": 'quranic-sciences-tafsir',
  "L'Art du Waqf & Ibtida (Pauses)": 'waqf-ibtida',

  // Quran English
  "Ten Mutawatir Recitations (Qira'at)": '10-qiraat',
  'Quranic Orthography & Writing Rules': 'mushaf-script',
  'Quranic Sciences & Tafsir Principles': 'quranic-sciences-tafsir',
  'The Science of Waqf & Ibtida (Pauses)': 'waqf-ibtida',

  // Arabic Arabic
  'النحو والصرف العربي': 'arabic-grammar',
  'الأدب والبلاغة والبيان': 'arabic-literature',
  'فقه اللغة وأسرار العربية': 'arabic-philology',
  'علم العروض والقوافي وموسيقى الشعر': 'arabic-metrics',
  'الإنشاء والخطابة والكتابة الأدبية': 'creative-writing',

  // Arabic French
  'Syntaxe & Morphologie Arabes': 'arabic-grammar',
  'Littérature, Rhétorique & Éloquence': 'arabic-literature',
  'Philologie Arabe & Sémantique': 'arabic-philology',
  'Métrique (Arud) & Poésie Classique': 'arabic-metrics',
  'Rédaction Littéraire & Art Oratoire': 'creative-writing',

  // Arabic English
  'Arabic Grammar & Morphology': 'arabic-grammar',
  'Literature, Rhetoric & Eloquence': 'arabic-literature',
  'Arabic Philology & Semantics': 'arabic-philology',
  'Arabic Metrics (Arud) & Poetics': 'arabic-metrics',
  'Eloquent Prose & Creative Writing': 'creative-writing',

  // Shariah Arabic
  'الفقه الإسلامي وتأصيل الأحكام': 'islamic-fiqh',
  'العقيدة الإسلامية والتوحيد': 'islamic-creed',
  'أصول الفقه وقواعد الاستنباط الفقهي': 'principles-of-fiqh',
  'أصول الفقه وقواعد الاستدلال الفقهي': 'principles-of-fiqh',
  'مصطلح الحديث وعلوم الأثر الشريف': 'hadith-sciences',
  'السيرة النبوية والشمائل المحمدية المطهرة': 'prophetic-seerah',
  'علم المنطق السني وعلم الكلام الأزهري': 'islamic-logic',

  // Shariah French
  'Jurisprudence Islamique (Fiqh)': 'islamic-fiqh',
  'Dogme Sunnite & Théologie': 'islamic-creed',
  'Principes de Jurisprudence (Usul al-Fiqh)': 'principles-of-fiqh',
  'Sciences & Terminologie du Hadith': 'hadith-sciences',
  'Vie du Prophète & Nobles Caractères': 'prophetic-seerah',
  'Théologie & Logique Sunnite': 'islamic-logic',

  // Shariah English
  'Islamic Jurisprudence (Fiqh)': 'islamic-fiqh',
  'Islamic Creed (Aqidah)': 'islamic-creed',
  'Principles of Jurisprudence (Usul al-Fiqh)': 'principles-of-fiqh',
  'Hadith Sciences & Terminology': 'hadith-sciences',
  'Seerah & Prophetic Noble Qualities': 'prophetic-seerah',
  'Sunni Logic (Mantiq) & Theology': 'islamic-logic',

  // Youth Arabic
  'القاعدة النورانية وتأسيس اللسان': 'qaida-nuraniyyah',
  'مأموريات التجويد وحفظ القرآن للنشء': 'juz-amma',
  'ميكانيكا العبادات والآداب الإسلامية': 'kids-salah',
  'قصص الأنبياء والتاريخ الإسلامي المبسط': 'prophet-stories',
  'حفظ الأذكار النبوية والأدعية اليومية للطفل': 'kids-adhkar',
  'التربية الأخلاقية والآداب الإسلامية العامة': 'kids-ethics',

  // Youth French
  'Qaida Nuraniyyah & Éveil à la Lecture': 'qaida-nuraniyyah',
  'Mémorisation du Juz Amma pour Jeunes': 'juz-amma',
  'Ablutions, Prière & Adab Pratique': 'kids-salah',
  'Histoires des Prophètes & Histoires du Coran': 'prophet-stories',
  'Invocations & Adhkar pour le Quotidien': 'kids-adhkar',
  'Éducation Morale & Nobles Vertus': 'kids-ethics',

  // Youth English
  'Qaida Nuraniyyah & Reading Basics': 'qaida-nuraniyyah',
  'Juz Amma Memorization & Tajweed': 'juz-amma',
  'Salah, Wudu & Practical Daily Adab': 'kids-salah',
  "Stories of the Prophets & Qur'an Stories": 'prophet-stories',
  "Stories of the Prophets & Qur'anic Tales": 'prophet-stories',
  "Daily Adhkar & Prophet's Prayers": 'kids-adhkar',
  "Daily Adhkar & Prophet's Supplications": 'kids-adhkar',
  'Islamic Ethics & Noble Character': 'kids-ethics'
};

interface Level {
  num: string;
  title: string;
  desc: string;
}

interface BookItem {
  title: string;
  author: string;
  desc: string;
}

interface FacultyMember {
  name: string;
  title: string;
  credentials: string[];
  bio: string;
}

interface FAQItem {
  q: string;
  a: string;
}

interface CourseData {
  slug?: string;
  image: string;
  imageAlt?: string;
  iconName: string;
  title: string;
  tagline: string;
  desc: string;
  path: string;
  stats: {
    duration: string;
    syllabus: string;
    level: string;
  };
}

interface TrackData {
  title: string;
  subtitle: string;
  desc: string;
  levels: Level[];
  books: BookItem[];
  outcomes: string[];
  teachers: FacultyMember[];
  courses: CourseData[];
}

function quranCards(locale: 'ar' | 'en' | 'fr'): CourseData[] {
  return QURAN_COURSE_ORDER.map(slug => {
    const { image, imageAlt, title, focus, tagline, path, duration, syllabus, level } = quranCourse(locale, slug);
    return {
      slug, image, imageAlt, title, path, tagline: focus, desc: tagline,
      iconName: slug === 'quran-memorization' ? 'Award' : 'BookOpen',
      stats: { duration, syllabus, level },
    };
  });
}

function arabicCards(locale: 'ar' | 'en' | 'fr'): CourseData[] {
  return ARABIC_COURSE_ORDER.map(slug => {
    const { image, imageAlt, title, focus, tagline, path, duration, syllabus, level } = arabicCourse(locale, slug);
    return {
      slug, image, imageAlt, title, path, tagline: focus, desc: tagline,
      iconName: slug === 'modern-standard-arabic' ? 'Languages' : slug === 'quranic-arabic' ? 'BookOpen' : 'Feather',
      stats: { duration, syllabus, level },
    };
  });
}

function islamicCards(locale: 'ar' | 'en' | 'fr'): CourseData[] {
  return ISLAMIC_COURSE_ORDER.map(slug => {
    const { image, imageAlt, title, focus, tagline, path, duration, syllabus, level } = islamicCourse(locale, slug);
    return {
      slug, image, imageAlt, title, path, tagline: focus, desc: tagline,
      iconName: slug === 'tafsir-for-beginners' ? 'BookOpen' : slug === 'prophetic-seerah' ? 'Compass' : 'ShieldCheck',
      stats: { duration, syllabus, level },
    };
  });
}

const ACADEMIC_DATABASE: Record<string, Record<string, TrackData>> = {
  ar: {
    quran: {
      title: 'القرآن والتجويد',
      subtitle: 'القراءة وتصحيح التلاوة والحفظ',
      desc: 'اختر البداية التي تناسبك، من تعلّم القراءة إلى ضبط التلاوة أو مراجعة المحفوظ. يحدد المعلم معك نقطة البداية في تقييم مجاني، وللمتقدمين مسار للإسناد بشروطه المعتمدة.',
      levels: [
        { num: '01', title: 'المستوى التمهيدي: تحرير المخارج وتصحيح الأداء', desc: 'التركيز الكامل على إخراج كل حرف من مخرجه الدقيق، وضبط صفات الحروف وتصحيح الحركات السبع للأداء القرآني الفصيح.' },
        { num: '02', title: 'المستوى المتوسط: أحكام التجويد التطبيقية', desc: 'دراسة عملية ونظرية لأحكام النون الساكنة والتنوين، والميم الساكنة، وأحكام المدود، والوقف والابتداء مع التطبيق أثناء التلاوة.' },
        { num: '03', title: 'المستوى المتقدم: التمكين والحفظ المنهجي', desc: 'حفظ وتثبيت القرآن الكريم بجدول مخصص يراعي قدرات الطالب، مع ربط الآيات ومراجعة المحفوظ القديم بطريقة الألواح العلمية.' },
        { num: '04', title: 'الإجازة والسند المتصل بالرسول ﷺ', desc: 'تلاوة الختمة الكاملة غيبا بضبط ودقة متناهية للحصول على السند المتصل برواية حفص عن عاصم أو رواية ورش وعموم القراءات العشر.' }
      ],
      books: [
        { title: 'تحفة الأطفال والغلمان', author: 'الإمام سليمان الجمزوري', desc: 'متن منظوم ميسر يجمع القواعد الأساسية لأحكام التجويد كالميم والنون الساكنة والمدود.' },
        { title: 'المقدمة الجزرية', author: 'الإمام محمد بن الجزري', desc: 'المنظومة الأم في تجويد القرآن ومخارج الحروف وصفاتها للطلاب المتقدمين.' },
        { title: 'القرآن الكريم برواية حفص عن عاصم', author: 'طريق الشاطبية', desc: 'الرواية الأكثر شيوعا وضبطا، ودراسة أصولها الأدائية وتطبيقها العملي.' }
      ],
      outcomes: [
        'نطق الحروف العربية نطقا فصيحا خاليا من اللحن الجلي والخفي.',
        'تطبيق أحكام التجويد تلقائيا أثناء القراءة دون تكلف.',
        'حفظ أجزاء من كتاب الله مع التثبيت والربط الدقيق.',
        'فهم الفروق الأدائية بين القراءات المتواترة وشروط الإجازة.'
      ],
      teachers: [
        { name: 'هيئة مقرئي القرآن والتجويد بالأزهر', title: 'متخصصون في تصحيح التلاوة والحفظ والقراءات', credentials: ['خريجو جامعة الأزهر الشريف', 'مجازون في تدريس القرآن والتجويد'], bio: 'نخبة من خريجي جامعة الأزهر المجازين لتدريس القراءة والتجويد والحفظ فردياً عبر زووم بالعربية والإنجليزية والفرنسية.' },
        { name: 'معلمات أزهريات مجازات للأخوات والناشئين', title: 'تدريس فردي للنساء والأطفال مع كامل الخصوصية', credentials: ['مجازات في التلاوة والحفظ', 'خبرة تربوية في تعليم الأخوات والنشء'], bio: 'فريق متفرغ من المعلمات الأزهريات المجازات لتعليم التلاوة والتجويد والحفظ للأخوات والأطفال، مع الحفاظ التام على الخصوصية.' }
      ],
      courses: [
        ...quranCards('ar'),
        {
          image: '/images/article_qiraat.png',
          iconName: 'BookOpen',
          title: 'علم القراءات العشر المتواترة',
          tagline: 'تلقي الروايات وضبط الأداء',
          desc: 'دراسة أصول القراءات العشر المتواترة من طريقي الشاطبية والدرة وتطبيقها بمجالس الجمع والإفراد للحصول على السند المتصل.',
          path: 'مسار القرآن الكريم',
          stats: { duration: '60 ساعة', syllabus: 'الشاطبية والدرة', level: 'متقدم جدا' }
        },
        {
          image: '/images/course_shatibiyyah.png',
          iconName: 'Layers',
          title: 'متن الشاطبية والدرة في القراءات',
          tagline: 'ضوابط القراءات السبع والعشر',
          desc: 'دراسة منظومة الشاطبية والدرة لضبط أصول القراءات السبع والعشر، وتطبيقها العملي والتحريري في التلاوة والتلقي.',
          path: 'مسار القرآن الكريم',
          stats: { duration: '50 ساعة', syllabus: 'الشاطبية والدرة', level: 'متقدم' }
        },
        {
          image: '/images/pillar-manuscript.png',
          iconName: 'Feather',
          title: 'رسم المصحف العثماني وضبطه',
          tagline: 'قواعد كتابة وحفظ الرسم العثماني',
          desc: 'دراسة أصول الرسم العثماني وقواعد الضبط وعلاقة ذلك بالأداء القرآني وتواتر النص عبر العصور والمصاحف الأثرية.',
          path: 'مسار القرآن الكريم',
          stats: { duration: '30 ساعة', syllabus: 'رسم المصحف', level: 'تأصيلي' }
        },
        {
          image: '/images/pillar-study.png',
          iconName: 'Book',
          title: 'علوم القرآن وأصول التفسير',
          tagline: 'مناهج التفسير وأسباب النزول',
          desc: 'دراسة أسباب النزول، المكي والمدني، الناسخ والمنسوخ، وتاريخ جمع القرآن وتدوينه ومناهج المفسرين الأعلام واستنباط الأحكام.',
          path: 'مسار القرآن الكريم',
          stats: { duration: '40 ساعة', syllabus: 'علوم القرآن', level: 'تأصيلي' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'ShieldCheck',
          title: 'علم الوقف والابتداء في التلاوة',
          tagline: 'تمام المعنى وصون التلاوة',
          desc: 'دراسة أحكام الوقف والابتداء وتصنيفاتهما وتأثيرهما على المعنى النحوي والتفسيري لحماية القراءة من اللحن والفساد اللفظي.',
          path: 'مسار القرآن الكريم',
          stats: { duration: '24 ساعة', syllabus: 'أحكام الوقف والابتداء', level: 'متقدم' }
        }
      ]
    },
    arabic: {
      title: 'تعلّم اللغة العربية أونلاين',
      subtitle: 'من الصفر والعربية لفهم القرآن والفصحى الحديثة حتى النحو والبلاغة',
      desc: 'اختر نقطة البداية المناسبة لك في دروس فردية عبر Zoom: العربي من الصفر، العربية لفهم القرآن، الفصحى الحديثة والمحادثة، أو المسارات المتقدمة في النحو والصرف والبلاغة والألفية.',
      levels: [
        { num: '01', title: 'المستوى الأول: التأسيس والتكامل اللغوي', desc: 'بناء الثروة اللغوية الأساسية، والتدرب على المحادثة البسيطة، والتمكين من القراءة والكتابة الصحيحة للتراكيب العربية.' },
        { num: '02', title: 'المستوى الثاني: قواعد النحو وعلم الإعراب', desc: 'دراسة الجملة الاسمية والفعلية، والمرفوعات والمنصوبات والمجرورات من الأسماء، وتطبيق قواعد النحو على نصوص الفصحى.' },
        { num: '03', title: 'المستوى الثالث: علم الصرف وأوزان الكلمات', desc: 'فهم بنية الكلمة واشتقاقها، وتصريف الأفعال والمشتقات والمصادر والمجرد والمزيد لتوسيع الفهم الدلالي للالفاظ.' },
        { num: '04', title: 'المستوى الرابع: البلاغة والأدب وإعجاز النظم', desc: 'دراسة علوم المعاني والبيان والبديع، وتحليل التراكيب البلاغية الراقية وتذوق الشعر العربي وتطبيقه في فهم إعجاز النظم القرآني.' }
      ],
      books: [
        { title: 'الآجرومية في علم العربية', author: 'الإمام ابن آجروم الصنهاجي', desc: 'المتن الأساسي الأول لولوج علم النحو وفهم قواعد الإعراب بشكل مبسط ورصين.' },
        { title: 'قطر الندى وبل الصدى', author: 'الإمام ابن هشام الأنصاري', desc: 'شرح فقهي لغوي متوسط يعمق قواعد النحو ويبسط أصول الإعراب بالتفصيل الشافي.' },
        { title: 'العربية بين يديك', author: 'نخبة من علماء اللغة', desc: 'السلسلة المعاصرة الأقوى لتنمية مهارات التحدث والاستماع والقراءة لغير الناطقين بالعربية.' }
      ],
      outcomes: [
        'القدرة على التحدث بلغة عربية فصحى صحيحة خالية من اللحن العامي.',
        'إعراب الجمل المعقدة في القرآن الكريم والنصوص الأدبية إعرابا دقيقا.',
        'فهم بنية الكلمات وتصريفاتها وتوليد المشتقات اللغوية بمرونة.',
        'تذوق وجوه الإعجاز البلاغي والبياني في النص القرآني الكريم.'
      ],
      teachers: [
        { name: 'هيئة تدريس اللغة العربية واللسانيات بالأزهر', title: 'متخصصون في النحو والصرف والبلاغة والأدب', credentials: ['خريجو كليات اللغة العربية بجامعة الأزهر', 'خبرة في تدريس المتون اللغوية المعتمدة'], bio: 'متخصصون في تدريس النحو والصرف والأدب والبلاغة بمنهجية تدريجية تناسب المبتدئ والمتقدم في دروس فردية عبر زووم.' },
        { name: 'متخصصو تعليم العربية لغير الناطقين بها', title: 'تدريس الفصحى بلغات التواصل المعاصرة', credentials: ['تأهيل أكاديمي لتعليم العربية لغير الناطقين بها', 'إتقان الشرح بالإنجليزية والفرنسية'], bio: 'يعملون على بناء مهارات القراءة والكتابة والتعبير الفصيح للدارسين حول العالم بأسلوب تطبيقي متدرج.' }
      ],
      courses: [
        ...arabicCards('ar'),
        {
          image: '/images/course_arabic.png',
          iconName: 'Languages',
          title: 'النحو والصرف العربي',
          tagline: 'مفتاح فهم الوحيين',
          desc: 'صون اللسان وفهم تركيب الكلام العربي بدراسة الآجرومية وقطر الندى في النحو، ومتن البناء وتصريف الأفعال في علم الصرف.',
          path: 'مسار اللغة العربية',
          stats: { duration: '50 ساعة', syllabus: 'الآجرومية وبناء الأفعال', level: 'تمكيني' }
        },
        {
          image: '/images/course_literature.png',
          iconName: 'Feather',
          title: 'الأدب والبلاغة والبيان',
          tagline: 'جماليات اللسان العربي',
          desc: 'تذوق بلاغة القرآن المعجزة ودراسة المعلقات وروائع الشعر الجاهلي والإسلامي لبناء الملكة الأدبية والأسلوب البياني الراقي.',
          path: 'مسار اللغة العربية',
          stats: { duration: '45 ساعة', syllabus: 'المعلقات وروائع الشعر', level: 'تذوقي' }
        },
        {
          image: '/images/article_grammar.png',
          iconName: 'Award',
          slug: 'alfiya-ibn-malik',
          title: 'متن ألفية ابن مالك في النحو والصرف',
          tagline: 'تاج العلوم اللغوية والنحوية',
          desc: 'شرح ألفية ابن مالك في النحو والصرف وتدريب الطالب على إعراب الشواهد الشعرية والقرآنية المتقدمة لتمكين الملكة اللغوية والتأصيل النحوي.',
          path: 'مسار اللغة العربية',
          stats: { duration: '80 ساعة', syllabus: 'ألفية ابن مالك', level: 'متقدم جدا' }
        },
        {
          image: '/images/course_arabic.png',
          iconName: 'Compass',
          title: 'فقه اللغة وأسرار العربية',
          tagline: 'نشأة اللغات ودلالات الألفاظ',
          desc: 'دراسة خصائص اللغة العربية، ونشأة الألفاظ، والترادف والمشترك اللفظي، ودراسة معجمية متقدمة لتوسيع الفهم الدلالي وبلاغة المفردات.',
          path: 'مسار اللغة العربية',
          stats: { duration: '36 ساعة', syllabus: 'الصاحبي للثعالبي', level: 'متقدم' }
        },
        {
          image: '/images/course_literature.png',
          iconName: 'Layers',
          title: 'علم العروض والقوافي وموسيقى الشعر',
          tagline: 'ميزان الشعر وموسيقى الفصحى',
          desc: 'دراسة البحور الشعرية الستة عشر التي وضعها الخليل بن أحمد، وتدرب الطلاب على التقطيع العروضي وضبط القوافي الشعرية ونظم الأبيات.',
          path: 'مسار اللغة العربية',
          stats: { duration: '30 ساعة', syllabus: 'العروض والخليل', level: 'تمكيني' }
        },
        {
          image: '/images/course_arabic.png',
          iconName: 'BookOpen',
          title: 'الإنشاء والخطابة والكتابة الأدبية',
          tagline: 'صياغة الحجة وبناء الأسلوب',
          desc: 'تدريبات عملية على الكتابة النثرية الأدبية البليغة، صياغة المقالات العلمية، والخطابة وإلقاء الحجج العقلية والخطب البليغة بالفصحى.',
          path: 'مسار اللغة العربية',
          stats: { duration: '32 ساعة', syllabus: 'أدب الكاتب والإنشاء', level: 'تمكيني' }
        }
      ]
    },
    islamic: {
      title: 'العلوم الشرعية الإسلامية وأصول الدين',
      subtitle: 'مسار التفقه المنهجي وفق المذاهب الأربعة المعتمدة',
      desc: 'بناء الوعي الشرعي والمنهجي للطالب المعاصر من خلال دراسة الفقه الإسلامي المذهبي، العقيدة السنية الصافية، السيرة النبوية العطرة، وأصول علوم الحديث والتفسير.',
      levels: [
        { num: '01', title: 'المستوى الأول: فقه العبادات الميسر والعقيدة', desc: 'تصحيح الطهارة، الصلاة، الصيام، الزكاة، والحج وفق مذهب الطالب الفقهي، ودراسة أركان الإيمان وأصول الاعتقاد الصحيحة.' },
        { num: '02', title: 'المستوى الثاني: السيرة النبوية والأخلاق الإسلامية', desc: 'تتبع حياة النبي ﷺ من الولادة إلى الوفاة، وتدارس الشمائل المحمدية وغرس الآداب والأخلاق الإسلامية الرفيعة.' },
        { num: '03', title: 'المستوى الثالث: أصول الفقه وقواعد الاستدلال', desc: 'دراسة كيفية استنباط الأحكام الشرعية من أدلتها التفصيلية (الكتاب، السنة، الإجماع، القياس) وفهم مقاصد الشريعة الإسلامية.' },
        { num: '04', title: 'المستوى الرابع: علوم الحديث الشريف ومصطلحه', desc: 'دراسة كيفية التحقق من الأحاديث النبوية، وفهم تصنيفات الحديث (الصحيح، الحسن، الضعيف) وقواعد الجرح والتعديل.' }
      ],
      books: [
        { title: 'متن أبي شجاع (الغاية والتقريب)', author: 'القاضي أبو شجاع الشافعي', desc: 'المتن المعتمد للمبتدئين في الفقه الشافعي، ويشمل جميع أبواب الفقه بعبارة وجيزة.' },
        { title: 'العقيدة الطحاوية', author: 'الإمام أبو جعفر الطحاوي', desc: 'بيان عقيدة أهل السنة والجماعة المتفق عليها بين أئمة السلف والخلف دون شبهات.' },
        { title: 'الأربعون النووية', author: 'الإمام يحيى بن شرف النووي', desc: 'أربعون حديثا جوامع من كلم النبي ﷺ تجمع أصول الإسلام وقواعد التشريع والأخلاق.' }
      ],
      outcomes: [
        'معرفة الأحكام الشرعية للعبادات والمعاملات اليومية معرفة مبنية على الأدلة والتقليد المنهجي.',
        'بناء عقلية شرعية متزنة تبتعد عن الغلو والتشدد والتفريط.',
        'فهم السيرة النبوية وتطبيق الهدي النبوي الشريف في الحياة الفردية والاجتماعية.',
        'امتلاك القدرة على قراءة وفهم المتون الشرعية التراثية بأسلوب علمي صحيح.'
      ],
      teachers: [
        { name: 'هيئة تدريس الفقه وأصوله بالأزهر', title: 'متخصصون في الفقه المذهبي وأصول الفقه', credentials: ['خريجو كلية الشريعة والقانون بجامعة الأزهر', 'تدريس المتون الفقهية المعتمدة'], bio: 'تأصيل منهجي للفقه الإسلامي وفق المذاهب الأربعة مع ربط الأحكام بالتطبيق العملي في حياة المسلم المعاصر.' },
        { name: 'متخصصو العقيدة والحديث والسيرة', title: 'أصول الدين والعلوم الشرعية المسندة', credentials: ['خريجو كلية أصول الدين بجامعة الأزهر', 'شرح متون العقيدة ومصطلح الحديث'], bio: 'عناية بترسيخ العقيدة السنية الوسطية وعلوم الحديث والسيرة النبوية بأسلوب علمي رصين يناسب مستوى الطالب.' }
      ],
      courses: [
        ...islamicCards('ar'),
        {
          image: '/images/course_fiqh.png',
          iconName: 'Scale',
          title: 'الفقه الإسلامي وتأصيل الأحكام',
          tagline: 'فقه العبادات والمعاملات',
          desc: 'تفقه في الدين على مذهب من المذاهب المعتبرة شرعا بالتدريج العلمي لتأصيل المسائل الفقهية وتطبيقها الفعلي.',
          path: 'مسار العلوم الشرعية',
          stats: { duration: '48 ساعة', syllabus: 'المتون المعتمدة', level: 'تأصيلي' }
        },
        {
          image: '/images/course_aqidah.png',
          iconName: 'ShieldCheck',
          title: 'العقيدة الإسلامية والتوحيد',
          tagline: 'أصول الدين ورسوخ اليقين',
          desc: 'تأصيل عقيدة أهل السنة والجماعة عبر المتون المعتمدة لبناء حصانة فكرية والرد على الشبهات المعاصرة والتحصين العقدي.',
          path: 'مسار العلوم الشرعية',
          stats: { duration: '36 ساعة', syllabus: 'الجوهرة والنسفية', level: 'تأصيلي' }
        },
        {
          image: '/images/course_usul.png',
          iconName: 'Compass',
          title: 'أصول الفقه وقواعد الاستدلال الفقهي',
          tagline: 'منهجية استنباط الأحكام الشرعية',
          desc: 'دراسة القواعد الأصولية التي تبين كيفية استخراج الفقه من أدلته الإجمالية وفق مناهج المتكلمين والفقهاء لتخريج الفروع وتأصيل الاجتهاد.',
          path: 'مسار العلوم الشرعية',
          stats: { duration: '44 ساعة', syllabus: 'الورقات واللمع في الأصول', level: 'تأصيلي' }
        },
        {
          image: '/images/course_hadith.png',
          iconName: 'Shield',
          title: 'مصطلح الحديث وعلوم الأثر الشريف',
          tagline: 'قواعد قبول ورد المرويات النبوية',
          desc: 'دراسة تصنيف الأحاديث من حيث القبول والرد، وفهم مناهج المحدثين في الجرح والتعديل وتخريج الأسانيد النبوية وصون السنة من الشبهات.',
          path: 'مسار العلوم الشرعية',
          stats: { duration: '40 ساعة', syllabus: 'نخبة الفكر والأثر', level: 'تأصيلي' }
        },
        {
          image: '/images/course_logic.png',
          iconName: 'BookOpen',
          title: 'علم المنطق السني وعلم الكلام الأزهري',
          tagline: 'صون الفكر وضبط الاستدلال العقلاني',
          desc: 'دراسة السلم المنورق لتأسيس التفكير السليم، وضبط الاستدلال العقلي والبرهنة، وفهم المصطلحات الأصولية والشروح العلمية للرد على الفلسفات الحديثة.',
          path: 'مسار العلوم الشرعية',
          stats: { duration: '30 ساعة', syllabus: 'السلم المنورق والشروح', level: 'متقدم' }
        }
      ]
    },
    kids: {
      title: 'مسار النشء والشباب لبناء الشخصية الإسلامية',
      subtitle: 'تأسيس متكامل للطفل المسلم المعاصر',
      desc: 'مسار شامل متدرج يهدف لبناء الهوية الإسلامية المعتدلة للطفل والناشئ (من سن 5 إلى 18 سنة)، عبر تعليم القراءة العربية السليمة، حفظ جزء عم وتجويده عمليا، وفهم أصول السلوك والآداب والعبادات اليومية.',
      levels: [
        { num: '01', title: 'المستوى الأول: التأسيس والقراءة السليمة', desc: 'إتقان مخارج الحروف العربية وضبط الحركات ومبادئ التهجي والقراءة الميسرة من المصحف الشريف.' },
        { num: '02', title: 'المستوى الثاني: الحفظ العملي وجزء عم', desc: 'مmemorisation لقصار السور والآيات مع تصحيح أحكام التجويد الأساسية بصورة عملية وتفاعلية.' },
        { num: '03', title: 'المستوى الثالث: العبادات والآداب اليومية', desc: 'التعريب العملي بالوضوء والصلاة، وحفظ أذكار اليوم والليلة، وترسيخ آداب المعاملات وبر الوالدين.' },
        { num: '04', title: 'المستوى الرابع: قصص الأنبياء والتاريخ المبسط', desc: 'دراسة قصص الأنبياء والدروس المستفادة منها لبناء القدوات والأبطال وتأصيل الهوية العقائدية.' }
      ],
      books: [
        { title: 'منهج القاعدة النورانية الميسرة', author: 'الشيخ نور محمد حقاني', desc: 'المنهجية الأقوى والأشهر عالميا لتأسيس الأطفال على مخارج الحروف الدقيقة والقراءة الصحيحة.' },
        { title: 'كتاب الآداب والعبادات المصور للناشئة', author: 'إدارة التعليم بالأكاديمية', desc: 'شرح مصور تفاعلي ومسابقات ترفيهية لتبسيط الفقه والآداب والسير النبوية للطفل.' },
        { title: 'أطلس قصص الأنبياء المصور للطفل', author: 'أكاديميون أزهريون', desc: 'مجموعة من القصص التاريخية للأنبياء بطريقة تربوية تفاعلية وجذابة تناسب ذهن الطفل.' }
      ],
      outcomes: [
        'قراءة الكلمات والتراكيب القرآنية من المصحف قراءة صحيحة ومستقلة.',
        'حفظ أجزاء من القرآن الكريم (جزء عم بالكامل) مع التجويد والترتيل.',
        'أداء فريضة الصلاة والوضوء أداء صحيحا وبانتظام.',
        'تمثل السلوكيات والأخلاق النبيلة مثل الصدق والأمانة وبر الوالدين.'
      ],
      teachers: [
        { name: 'هيئة مقرئي القرآن والتجويد بالأزهر', title: 'متخصصون في تصحيح التلاوة والحفظ والقراءات', credentials: ['خريجو جامعة الأزهر الشريف', 'مجازون في تدريس القرآن والتجويد'], bio: 'نخبة من خريجي جامعة الأزهر المجازين لتدريس القراءة والتجويد والحفظ فردياً عبر زووم بالعربية والإنجليزية والفرنسية.' },
        { name: 'معلمات أزهريات مجازات للأخوات والناشئين', title: 'تدريس فردي للنساء والأطفال مع كامل الخصوصية', credentials: ['مجازات في التلاوة والحفظ', 'خبرة تربوية في تعليم الأخوات والنشء'], bio: 'فريق متفرغ من المعلمات الأزهريات المجازات لتعليم التلاوة والتجويد والحفظ للأخوات والأطفال، مع الحفاظ التام على الخصوصية.' }
      ],
      courses: [
        {
          image: '/images/article_kids.png',
          iconName: 'BookOpen',
          title: 'القاعدة النورانية وتأسيس اللسان',
          tagline: 'خطوتك الأولى لتلاوة فصيحة',
          desc: 'تعليم مخارج الحروف والتهجي الصحيح وتأسيس القراءة والكتابة العربية للأطفال والناشئين باستخدام منهج القاعدة النورانية والتلقي التفاعلي.',
          path: 'مسار النشء والشباب',
          stats: { duration: '24 ساعة', syllabus: 'القاعدة النورانية', level: 'مبتدئ' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'Book',
          title: 'مأموريات التجويد وحفظ القرآن للنشء',
          tagline: 'مذاكرة التجويد وحفظ القرءان',
          desc: 'مراجعة وتثبيت المحفوظ من القرآن الكريم لقصار السور (جزء عم) وتلقين التجويد العملي للأطفال بطرق تفاعلية مبسطة ومحببة لنفوسهم.',
          path: 'مسار النشء والشباب',
          stats: { duration: '32 ساعة', syllabus: 'جزء عم والتجويد الفعلي', level: 'تأسيسي' }
        },
        {
          image: '/images/course_fiqh.png',
          iconName: 'Award',
          title: 'ميكانيكا العبادات والآداب الإسلامية',
          tagline: 'تربية إسلامية عملية',
          desc: 'تدريب عملي للطفل على كيفية الوضوء والصلاة الصحيحة وحفظ الأذكار الأساسية والآداب الإسلامية العامة في البيت والمدرسة والمعاملات.',
          path: 'مسار النشء والشباب',
          stats: { duration: '28 ساعة', syllabus: 'فقه العبادات للطفل والآداب', level: 'تأسيسي' }
        },
        {
          image: '/images/article_kids.png',
          iconName: 'Users',
          title: 'قصص الأنبياء والتاريخ الإسلامي المبسط',
          tagline: 'سير الأنبياء والقصص القرآني الممتع',
          desc: 'تدريس سير الأنبياء من آدم عليه السلام إلى خاتم النبيين ﷺ بأسلوب شيق ومبسط يناسب مدارك الأطفال والناشئين لبناء القدوات والأبطال.',
          path: 'مسار النشء والشباب',
          stats: { duration: '30 ساعة', syllabus: 'قصص الأنبياء والتاريخ', level: 'تأسيسي' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'ShieldCheck',
          title: 'حفظ الأذكار النبوية والأدعية اليومية للطفل',
          tagline: 'حصن الطفل اليومي بالذكر النبوي',
          desc: 'مراجعة وحفظ الأذكار اليومية (أذكار الصباح والمساء، الطعام، النوم، السفر، الاستيقاظ) وتطبيقها في سلوك الطفل اليومي لربطه بالسنة الشريفة.',
          path: 'مسار النشء والشباب',
          stats: { duration: '20 ساعة', syllabus: 'حصن المسلم المصور للطفل', level: 'تأسيسي' }
        },
        {
          image: '/images/course_fiqh.png',
          iconName: 'Award',
          title: 'التربية الأخلاقية والآداب الإسلامية العامة',
          tagline: 'غرس القيم والآداب الإسلامية الراسخة',
          desc: 'غرس القيم الأخلاقية الأساسية (الصدق، الأمانة، بر الوالدين، احترام الكبير، الرحمة بالصغير) وتدريب الطفل على الآداب العامة والمعاملة الحسنة.',
          path: 'مسار النشء والشباب',
          stats: { duration: '24 ساعة', syllabus: 'الآداب والأخلاق والشمائل للطفل', level: 'تربوي' }
        }
      ]
    }
  },
  fr: {
    quran: {
      title: 'Coran & Tajwid',
      subtitle: 'Lecture, prononciation et mémorisation',
      desc: 'Choisissez votre point de départ avec un enseignant lors d’une évaluation gratuite. Travaillez la lecture, le tajwid ou la mémorisation. Le parcours d’isnad est soumis à des conditions spécifiques.',
      levels: [
        { num: '01', title: 'Niveau Préparatoire : Phonétique & Prononciation Exacte', desc: 'Mise au point complète de la prononciation de chaque lettre arabe depuis son point d\'articulation (Makhraj) et correction des voyelles.' },
        { num: '02', title: 'Niveau Intermédiaire : Règles Pratiques du Tajwid', desc: 'Étude théorique et pratique des règles du Noun et Mim Sakina, des prolongations (Moudoud) et des règles d\'arrêt et de reprise (Waqf & Ibtida).' },
        { num: '03', title: 'Niveau Avancé : Mémorisation & Consolidation Structurée', desc: 'Mémorisation progressive du Coran avec un emploi du temps personnalisé, combinant révision intensive de l\'ancien et mémorisation du nouveau.' },
        { num: '04', title: 'Ijaza & Isnad Connecté au Prophète ﷺ', desc: 'Récitation intégrale du Coran de mémoire avec une précision absolue devant un Sheikh certifié pour obtenir l\'Ijaza officielle de transmission.' }
      ],
      books: [
        { title: 'Tuhfat al-Atfal wa al-Ghilman', author: 'Imam Souleymane al-Jamzouri', desc: 'Un poème didactique classique résumant les règles fondamentales du Tajwid de manière simple.' },
        { title: 'Al-Muqaddimah al-Jazariyyah', author: 'Imam Muhammad ibn al-Jazari', desc: 'Le poème fondateur le plus important sur la récitation coranique, destiné aux étudiants avancés.' },
        { title: 'Le Saint Coran selon la récitation de Hafs \'an \'Asim', author: 'Voie de la Shatibiyyah', desc: 'L\'étude approfondie des règles spécifiques à la lecture de Hafs, la plus répandue dans le monde.' }
      ],
      outcomes: [
        'Prononcer toutes les lettres arabes de manière parfaite sans aucun défaut.',
        'Appliquer naturellement les règles de Tajwid lors de la récitation spontanée.',
        'Mémoriser des parties importantes du Coran avec une excellente fluidité.',
        'Comprendre les conditions de l\'Ijaza et l\'histoire de la transmission orale.'
      ],
      teachers: [
        { name: 'Enseignants de Coran & Tajwid d\'Al-Azhar', title: 'Spécialistes en récitation, Tajwid et mémorisation', credentials: ['Diplômés de l\'Université d\'Al-Azhar', 'Formation à l\'enseignement individuel sur Zoom'], bio: 'Diplômés d\'Al-Azhar assurant des cours particuliers en lecture, correction de Tajwid et mémorisation en français, anglais et arabe.' },
        { name: 'Enseignantes Certifiées d\'Al-Azhar', title: 'Cours particuliers pour sœurs et enfants', credentials: ['Enseignantes diplômées en récitation et Tajwid', 'Accompagnement adapté aux femmes et aux jeunes'], bio: 'Équipe d\'enseignantes d\'Al-Azhar dédiées aux sœurs et aux enfants sur tous les fuseaux horaires, dans le respect de leur vie privée.' }
      ],
      courses: [
        ...quranCards('fr'),
        {
          image: '/images/article_qiraat.png',
          iconName: 'BookOpen',
          title: 'Les Dix Lectures Mutawatir',
          tagline: 'Transmission & Variantes de Lecture',
          desc: 'Étude des fondements des dix lectures du Coran via la Shatibiyyah et la Durrah, et récitation pratique pour l\'obtention de l\'Ijaza.',
          path: 'Parcours Coran',
          stats: { duration: '60 h', syllabus: 'Shatibiyyah & Durrah', level: 'Avancé+' }
        },
        {
          image: '/images/course_shatibiyyah.png',
          iconName: 'Layers',
          title: 'Matn al-Shatibiyyah & al-Durrah',
          tagline: 'Les Règles des 7 & 10 Lectures',
          desc: 'Étude approfondie des célèbres poèmes didactiques pour maîtriser les variantes de récitation et leur application pratique en séance.',
          path: 'Parcours Coran',
          stats: { duration: '50 h', syllabus: 'Shatibiyyah', level: 'Avancé' }
        },
        {
          image: '/images/pillar-manuscript.png',
          iconName: 'Feather',
          title: 'Orthographe Coranique (Rasm Uthmani)',
          tagline: 'Règles d\'Écriture & Tracé Othmanien',
          desc: 'Étude de l\'orthographe officielle du Coran, des signes de vocalisation et de leur impact direct sur la transmission textuelle.',
          path: 'Parcours Coran',
          stats: { duration: '30 h', syllabus: 'Rasm al-Mus-haf', level: 'Fondateur' }
        },
        {
          image: '/images/pillar-study.png',
          iconName: 'Book',
          title: 'Sciences du Coran & Principes d\'Exégèse',
          tagline: 'Méthodologie du Tafsir & Révélation',
          desc: 'Étude du contexte de révélation (Asbab al-Nouzoul), de l\'abrogation (Nasikh/Mansoukh) et des écoles classiques de Tafsir.',
          path: 'Parcours Coran',
          stats: { duration: '40 h', syllabus: 'Sciences du Coran', level: 'Fondateur' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'ShieldCheck',
          title: 'L\'Art du Waqf & Ibtida (Pauses)',
          tagline: 'Préservation du Sens & Récitation Flude',
          desc: 'Étude des règles d\'arrêt et de reprise de la récitation afin de préserver la structure grammaticale et le sens théologique des versets.',
          path: 'Parcours Coran',
          stats: { duration: '24 h', syllabus: 'Règles du Waqf', level: 'Avancé' }
        }
      ]
    },
    arabic: {
      title: 'Apprendre l’Arabe en Ligne',
      subtitle: 'Débutants, arabe coranique, Fusha & conversation, puis grammaire classique',
      desc: 'Choisissez votre parcours en cours individuels sur Zoom : arabe pour débutants, arabe coranique, arabe moderne & conversation (Fusha), ou les disciplines avancées en syntaxe, morphologie et rhétorique.',
      levels: [
        { num: '01', title: 'Niveau 1 : Alphabétisation & Communication', desc: 'Apprentissage de la lecture, de l\'écriture et des règles de base de la communication quotidienne pour acquérir un premier vocabulaire.' },
        { num: '02', title: 'Niveau 2 : Syntaxe (Nahw) & Déclinaisons', desc: 'Étude de la structure de la phrase nominale et verbale, des déclinaisons (I\'rab) et de l\'application des règles sur les textes.' },
        { num: '03', title: 'Niveau 3 : Morphologie (Sarf) & Structures', desc: 'Compréhension de la racine des mots arabes, de la dérivation des verbes et des noms pour élargir son vocabulaire de manière intuitive.' },
        { num: '04', title: 'Niveau 4 : Rhétorique (Balaghah) & Style littéraire', desc: 'Étude des figures de style, de la sémantique et de la beauté de la prose et de la poésie classique, appliquée au texte coranique.' }
      ],
      books: [
        { title: 'Al-Ajurrumiyyah dans la langue arabe', author: 'Imam Ibn Ajourroum', desc: 'Le manuel classique le plus réputé pour débuter l\'étude de la grammaire et de la syntaxe.' },
        { title: 'Qatr al-Nada wa Ball al-Sada', author: 'Imam Ibn Hisham al-Ansari', desc: 'Un texte de grammaire intermédiaire qui approfondit les règles de syntaxe et les subtilités de la langue.' },
        { title: 'Al-Arabiyyah Bayna Yadayk', author: 'Un panel de linguistes', desc: 'La méthode moderne de référence pour développer l\'écoute, l\'expression orale et écrite.' }
      ],
      outcomes: [
        'S\'exprimer avec fluidité en arabe littéraire sans erreurs de grammaire.',
        'Analyser grammaticalement (I\'rab) des versets et textes littéraires complexes.',
        'Comprendre les processus de dérivation morphologique des mots arabes.',
        'Apprécier la beauté et la subtilité rhétorique (Balaghah) du texte coranique.'
      ],
      teachers: [
        { name: 'Enseignants d\'Arabe Classique d\'Al-Azhar', title: 'Spécialistes en syntaxe, morphologie et rhétorique', credentials: ['Diplômés de la Faculté de Langue Arabe d\'Al-Azhar', 'Enseignement des traités grammaticaux classiques'], bio: 'Enseignement progressif de la grammaire, de la morphologie et de la littérature arabe en cours individuels adaptés au niveau de l\'élève.' },
        { name: 'Spécialistes de l\'Arabe pour Non-Arabophones', title: 'Pédagogie bilingue et expression courante', credentials: ['Formation dédiée à l\'arabe langue étrangère', 'Explications claires en français et en anglais'], bio: 'Accompagnement pratique pour développer la lecture, la compréhension et l\'expression en arabe littéraire.' }
      ],
      courses: [
        ...arabicCards('fr'),
        {
          image: '/images/course_arabic.png',
          iconName: 'Languages',
          title: 'Syntaxe & Morphologie Arabes',
          tagline: 'Clé des Textes Sacrés',
          desc: 'Maîtrisez les structures de la langue à travers l\'étude de l\'Ajurrumiyyah, du Qatr al-Nada en syntaxe et du manuel al-Bina en morphologie.',
          path: 'Langue Arabe',
          stats: { duration: '50 h', syllabus: 'Ajurrumiyyah & Conjugaison', level: 'Intermédiaire' }
        },
        {
          image: '/images/course_literature.png',
          iconName: 'Feather',
          title: 'Littérature, Rhétorique & Éloquence',
          tagline: 'Esthétique de la Langue',
          desc: 'Découvrez la rhétorique coranique, étudiez les grands poèmes préislamiques (Mu\'allaqat) et apprenez à apprécier le style classique.',
          path: 'Langue Arabe',
          stats: { duration: '45 h', syllabus: 'Rhabillage & Poésie', level: 'Esthétique' }
        },
        {
          image: '/images/article_grammar.png',
          iconName: 'Award',
          slug: 'alfiya-ibn-malik',
          title: 'L\'Alfiyyah d\'Ibn Malik',
          tagline: 'Le Sommet de la Syntaxe Arabe',
          desc: 'Étude approfondie du célèbre poème de 1000 vers résumant les règles de grammaire et de morphologie pour les étudiants avancés.',
          path: 'Langue Arabe',
          stats: { duration: '80 h', syllabus: 'Alfiyyah d\'Ibn Malik', level: 'Avancé+' }
        },
        {
          image: '/images/course_arabic.png',
          iconName: 'Compass',
          title: 'Philologie Arabe & Sémantique',
          tagline: 'Origine de la Langue & Lexicologie',
          desc: 'Étude des caractéristiques uniques de la langue arabe, de la formation des mots, des synonymes et de l\'histoire des grands dictionnaires.',
          path: 'Langue Arabe',
          stats: { duration: '36 h', syllabus: 'As-Sahibi de Tha\'alibi', level: 'Avancé' }
        },
        {
          image: '/images/course_literature.png',
          iconName: 'Layers',
          title: 'Métrique (Arud) & Poésie Classique',
          tagline: 'Rythme & Musique du Vers Arabe',
          desc: 'Étude des 16 mètres poétiques arabes établis par Al-Khalil ibn Ahmad, et pratique de la scansion et des règles de rimes.',
          path: 'Langue Arabe',
          stats: { duration: '30 h', syllabus: 'Métrique d\'Al-Khalil', level: 'Avancé' }
        },
        {
          image: '/images/course_arabic.png',
          iconName: 'BookOpen',
          title: 'Rédaction Littéraire & Art Oratoire',
          tagline: 'Composition Éloquente & Rhétorique',
          desc: 'Exercices pratiques d\'écriture littéraire en prose, de rédaction d\'essais académiques et d\'art oratoire en arabe littéraire.',
          path: 'Langue Arabe',
          stats: { duration: '32 h', syllabus: 'Adab al-Katib', level: 'Intermédiaire' }
        }
      ]
    },
    islamic: {
      title: 'Sciences de la Shariah & Théologie Islamique',
      subtitle: 'Étude Méthodologique selon les Écoles Orthodoxes',
      desc: 'Un programme conçu pour construire une compréhension solide et équilibrée de l\'islam à travers l\'étude de la jurisprudence (Fiqh), du dogme (\'Aqidah sunnite), de la vie du Prophète (Seerah) et des principes du Hadith.',
      levels: [
        { num: '01', title: 'Niveau 1 : Jurisprudence Pratique & Fondements', desc: 'Maîtrise des règles de la purification, de la prière, du jeûne et de la Zakat selon l\'école de jurisprudence choisie.' },
        { num: '02', title: 'Niveau 2 : Vie du Prophète (Seerah) & Éthique', desc: 'Étude chronologique de la vie du Prophète ﷺ, de ses caractères nobles (Shama\'il) et de l\'éthique musulmane au quotidien.' },
        { num: '03', title: 'Niveau 3 : Principes du Droit (Usul al-Fiqh)', desc: 'Apprentissage de la méthodologie de déduction des lois et des règles d\'interprétation des textes législatifs (Coran, Sunnah).' },
        { num: '04', title: 'Niveau 4 : Sciences du Hadith & Terminologie', desc: 'Étude de la méthode scientifique de transmission des paroles prophétiques et des critères d\'authenticité des récits.' }
      ],
      books: [
        { title: 'Le Matn d\'Abou Chouja\' dans le Fiqh', author: 'Cadi Abou Chouja\'', desc: 'Le texte classique de référence pour l\'apprentissage de la jurisprudence selon l\'école shafi\'ite.' },
        { title: 'La \'Aqidah Tahawiyyah', author: 'Imam Abou Ja\'far al-Tahawi', desc: 'L\'exposé le plus célèbre de la croyance sunnite consensuelle, exempt de déviations.' },
        { title: 'Les Quarante Hadiths d\'Al-Nawawi', author: 'Imam Yahya al-Nawawi', desc: 'Une sélection de 42 hadiths fondamentaux résumant les principes moraux et légaux de l\'islam.' }
      ],
      outcomes: [
        'Pratiquer les rites de culte quotidiens sur des bases juridiques claires.',
        'Comprendre les fondements du dogme musulman sunnite traditionnel.',
        'Analyser la vie du Prophète et appliquer son modèle de comportement dans sa vie.',
        'Lire et comprendre les textes classiques du patrimoine islamique avec méthode.'
      ],
      teachers: [
        { name: 'Enseignants de Fiqh & Usul d\'Al-Azhar', title: 'Jurisprudence des quatre écoles et fondements', credentials: ['Diplômés de la Faculté de Charia d\'Al-Azhar', 'Étude méthodique des manuels reconnus'], bio: 'Enseignement clair du Fiqh selon les écoles orthodoxes, relié à la pratique quotidienne du musulman.' },
        { name: 'Spécialistes en Aqida, Hadith & Sira', title: 'Théologie sunnite et sciences prophétiques', credentials: ['Diplômés en Usul al-Din à Al-Azhar', 'Transmission des textes classiques de croyance'], bio: 'Étude structurée du dogme sunnite, des sciences du Hadith et de la Sira avec une approche académique équilibrée.' }
      ],
      courses: [
        ...islamicCards('fr'),
        {
          image: '/images/course_fiqh.png',
          iconName: 'Scale',
          title: 'Jurisprudence Islamique (Fiqh)',
          tagline: 'Adoration & Transactions',
          desc: 'Étudiez la jurisprudence islamique selon l\'une des écoles reconnues à travers les manuels classiques de référence.',
          path: 'Sciences Islamiques',
          stats: { duration: '48 h', syllabus: 'Manuels Agréés', level: 'Fondations' }
        },
        {
          image: '/images/course_aqidah.png',
          iconName: 'ShieldCheck',
          title: 'Dogme Sunnite & Théologie',
          tagline: 'Croyance & Conviction Ferme',
          desc: 'Assimilez la théologie sunnite traditionnelle à travers les textes classiques pour solidifier votre foi.',
          path: 'Sciences Islamiques',
          stats: { duration: '36 h', syllabus: 'Jawharah & An-Nasafiyyah', level: 'Fondations' }
        },
        {
          image: '/images/course_usul.png',
          iconName: 'Compass',
          title: 'Principes de Jurisprudence (Usul al-Fiqh)',
          tagline: 'Méthodologie de Déduction des Lois',
          desc: 'Étude des fondements méthodologiques de l\'extraction des règles de droit depuis leurs sources originelles (Coran, Sunnah, Consensus, Analogie).',
          path: 'Sciences Islamiques',
          stats: { duration: '44 h', syllabus: 'Les Waraqat de Jouwayni', level: 'Théorique' }
        },
        {
          image: '/images/course_hadith.png',
          iconName: 'Shield',
          title: 'Sciences & Terminologie du Hadith',
          tagline: 'Règles de Critique des Récits',
          desc: 'Étude des critères de classification des hadiths, de la fiabilité des rapporteurs et de l\'histoire de la codification de la Sunnah.',
          path: 'Sciences Islamiques',
          stats: { duration: '40 h', syllabus: 'Nukhbat al-Fikar d\'Ibn Hajar', level: 'Théorique' }
        },
        {
          image: '/images/course_logic.png',
          iconName: 'BookOpen',
          title: 'Théologie & Logique Sunnite',
          tagline: 'Raisonnement & Argumentation Rationnelle',
          desc: 'Étude du Sullam al-Munawraq pour structurer la pensée logique, construire des démonstrations et réfuter les doutes théologiques.',
          path: 'Sciences Islamiques',
          stats: { duration: '30 h', syllabus: 'Sullam al-Munawraq', level: 'Avancé' }
        }
      ]
    },
    kids: {
      title: 'Parcours Jeunesse : Éducation & Valeurs Islamiques',
      subtitle: 'Former le Caractère & Mémoriser le Coran',
      desc: 'Un cursus complet adapté aux enfants et adolescents (de 5 à 18 ans) pour acquérir une lecture fluide du Coran, mémoriser des sourates avec Tajwid, apprendre la prière et cultiver les vertus de l\'islam.',
      levels: [
        { num: '01', title: 'Niveau 1 : Lecture Correcte & Phonétique', desc: 'Maîtrise des lettres, de la prononciation et des règles de lecture directe du Coran grâce à la Qaida Nuraniyyah.' },
        { num: '02', title: 'Niveau 2 : Mémorisation Pratique & Tajwid', desc: 'Mémorisation du Juz Amma avec application interactive des règles de base pour une belle récitation.' },
        { num: '03', title: 'Niveau 3 : Pratique du Culte & Bon Comportement', desc: 'Apprentissage concret des ablutions, de la prière, des invocations du quotidien et des règles de politesse (Adab).' },
        { num: '04', title: 'Niveau 4 : Histoires du Coran & Modèles de Vie', desc: 'Découverte des histoires des Prophètes et de la vie des Compagnons pour s\'inspirer de leurs nobles valeurs.' }
      ],
      books: [
        { title: 'La Méthode Qaida Nuraniyyah Maternelle', author: 'Sheikh Nour Muhammad Haqqani', desc: 'La méthode de référence universelle pour former l\'appareil phonétique des enfants à la lecture du Coran.' },
        { title: 'Le Guide Illustré des Bonnes Manières', author: 'Éditions Éducatives d\'Al-Azhar', desc: 'Un support visuel coloré expliquant les règles de politesse, le comportement et la prière de façon ludique.' },
        { title: 'Les Plus Belles Histoires des Prophètes', author: 'Comité Éducatif de l\'Académie', desc: 'Recueil de récits adaptés reliant les vies des Prophètes à des leçons éthiques pratiques et quotidiennes.' }
      ],
      outcomes: [
        'Lire des versets directement dans le Coran de manière autonome.',
        'Mémoriser le Juz Amma complet avec une récitation rythmée et correcte.',
        'Accomplir de façon autonome et correcte les prières quotidiennes.',
        'Adopter des comportements moraux nobles (respect, honnêteté, politesse).'
      ],
      teachers: [
        { name: 'Éducateurs de Coran pour la Jeunesse', title: 'Pédagogie adaptée aux enfants et adolescents', credentials: ['Diplômés d\'Al-Azhar en éducation et sciences islamiques', 'Méthode Qaida Nuraniyyah et mémorisation progressive'], bio: 'Encadrement bienveillant en cours individuels sur Zoom pour aider les enfants à lire et mémoriser avec plaisir.' },
        { name: 'Enseignantes Dédiées aux Enfants', title: 'Suivi doux et régulier pour les plus jeunes', credentials: ['Enseignantes diplômées d\'Al-Azhar', 'Expérience dans l\'apprentissage des enfants'], bio: 'Séances interactives et adaptées à l\'âge de chaque enfant, en lien régulier avec les parents.' }
      ],
      courses: [
        {
          image: '/images/article_kids.png',
          iconName: 'BookOpen',
          title: 'Qaida Nuraniyyah & Éveil à la Lecture',
          tagline: 'Premiers Pas vers la Récitation',
          desc: 'Apprentissage des points d\'articulation des lettres, de l\'écriture et de la lecture fluide du Coran grâce à la méthode Qaida Nuraniyyah.',
          path: 'Parcours Jeunesse',
          stats: { duration: '24 h', syllabus: 'Qaida Nuraniyyah', level: 'Débutant' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'Book',
          title: 'Mémorisation du Juz Amma pour Jeunes',
          tagline: 'Mémorisation & Rythme Correct',
          desc: 'Mémorisation des sourates courtes du Coran avec correction directe de la prononciation et respect du Tajwid de manière interactive.',
          path: 'Parcours Jeunesse',
          stats: { duration: '32 h', syllabus: 'Juz Amma & Récitation', level: 'Fondations' }
        },
        {
          image: '/images/course_fiqh.png',
          iconName: 'Award',
          title: 'Ablutions, Prière & Adab Pratique',
          tagline: 'Éducation Religieuse & Culte',
          desc: 'Apprentissage pratique de la purification, de la prière, des invocations indispensables et des règles de comportement avec l\'entourage.',
          path: 'Parcours Jeunesse',
          stats: { duration: '28 h', syllabus: 'Fiqh pour Enfants', level: 'Fondations' }
        },
        {
          image: '/images/article_kids.png',
          iconName: 'Users',
          title: 'Histoires des Prophètes & Histoires du Coran',
          tagline: 'Récits Inspirants & Leçons Morales',
          desc: 'Découverte de la vie des messagers d\'Allah, d\'Adam à Muhammad ﷺ, racontée de manière captivante pour former des modèles de vertu.',
          path: 'Parcours Jeunesse',
          stats: { duration: '30 h', syllabus: 'Histoires des Prophètes', level: 'Fondations' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'ShieldCheck',
          title: 'Invocations & Adhkar pour le Quotidien',
          tagline: 'Rappel Quotidien & Spiritualité',
          desc: 'Mémorisation et pratique des invocations journalières (matin, soir, sommeil, repas, voyages) pour intégrer la présence divine au quotidien.',
          path: 'Parcours Jeunesse',
          stats: { duration: '20 h', syllabus: 'Invocations Illustrées', level: 'Fondations' }
        },
        {
          image: '/images/course_fiqh.png',
          iconName: 'Award',
          title: 'Éducation Morale & Nobles Vertus',
          tagline: 'Développement du Caractère Musulman',
          desc: 'Génération de comportements moraux (honnêteté, générosité, respect des parents, entraide) à travers des ateliers interactifs basés sur les textes.',
          path: 'Parcours Jeunesse',
          stats: { duration: '24 h', syllabus: 'Noble Caractère & Adab', level: 'Éducatif' }
        }
      ]
    }
  },
  en: {
    quran: {
      title: 'Quran & Tajweed',
      subtitle: 'Reading, pronunciation and memorization',
      desc: 'Choose a starting point with your teacher in a free assessment. Learn to read, refine your recitation or build a Hifz routine. Advanced students can discuss the requirements of the Isnad pathway.',
      levels: [
        { num: '01', title: 'Preparatory Level: Articulation Points & Correction', desc: 'Focusing on the correct extraction of each Arabic letter (Makhraj), letters\' attributes, and the rules of the seven vowels.' },
        { num: '02', title: 'Intermediate Level: Applied Tajweed Rulings', desc: 'Theoretical and practical study of the rules of Noon and Meem Sakinah, Mudood (prolongations), and the rules of stopping and starting.' },
        { num: '03', title: 'Advanced Level: Systematic Memorization & Hifdh', desc: 'Memorizing the Quran according to a customized timetable tailored to the student\'s memory capacity, with structured revision loops.' },
        { num: '04', title: 'Ijaza & Connected Chain of Transmission (Isnad)', desc: 'Reciting the entire Quran from memory with absolute precision and mastery before a certified Sheikh to receive the authorized Ijaza.' }
      ],
      books: [
        { title: 'Tuhfat al-Atfal in Tajweed rules', author: 'Imam Sulayman al-Jamzouri', desc: 'A popular and concise poetry manual summarizing the fundamental rules of Tajweed.' },
        { title: 'Al-Muqaddimah al-Jazariyyah', author: 'Imam Muhammad bin al-Jazari', desc: 'The most authoritative classical poem on Tajweed and articulation points for advanced students.' },
        { title: 'The Holy Quran narrated by Hafs from \'Asim', author: 'Way of Shatibiyyah', desc: 'The study and practical application of the most widely accepted recitation method and its structural details.' }
      ],
      outcomes: [
        'Pronounce all Arabic letters from their exact points of articulation without errors.',
        'Spontaneously apply Tajweed rules during recitation without artificial effort.',
        'Memorize select portions of the Quran with solid connection and speed.',
        'Understand the conditions of Ijaza and the historical chains of recitation.'
      ],
      teachers: [
        { name: 'Al-Azhar Quran & Recitation Faculty', title: 'Certified Reading, Tajweed & Hifz Specialists', credentials: ['Al-Azhar University Graduates', 'Live 1-on-1 Zoom Recitation Instruction'], bio: 'Verified Al-Azhar graduates delivering structured 1-on-1 Zoom instruction in Quran reading, Tajweed correction, and memorization in English, French, and Arabic.' },
        { name: 'Dedicated Female Al-Azhar Scholars', title: 'Private 1-on-1 Instruction for Sisters & Youth', credentials: ['Certified Female Al-Azhar Scholars', 'Experienced in Teaching Women & Children'], bio: 'Dedicated female Al-Azhar scholars available across all time zones for sisters and youth, with full respect for teacher privacy.' }
      ],
      courses: [
        ...quranCards('en'),
        {
          image: '/images/article_qiraat.png',
          iconName: 'BookOpen',
          title: 'Ten Mutawatir Recitations (Qira\'at)',
          tagline: 'Isnad & Advanced Récital Variations',
          desc: 'Study the rules of the ten mutawatir recitations from the Shatibiyyah and Durrah pathways, with practical compilation (Jam\') methods.',
          path: 'Quranic Path',
          stats: { duration: '60 Hrs', syllabus: 'Shatibiyyah & Durrah', level: 'Advanced+' }
        },
        {
          image: '/images/course_shatibiyyah.png',
          iconName: 'Layers',
          title: 'Matn al-Shatibiyyah & al-Durrah',
          tagline: 'Advanced Qira\'at Systems',
          desc: 'In-depth study of the Shatibiyyah and Durrah poems to master the systems and rules of the 7 and 10 recitations in practice.',
          path: 'Quranic Path',
          stats: { duration: '50 Hrs', syllabus: 'Shatibiyyah', level: 'Advanced' }
        },
        {
          image: '/images/pillar-manuscript.png',
          iconName: 'Feather',
          title: 'Quranic Orthography & Writing Rules',
          tagline: 'Uthmanic Script & Vocalization',
          desc: 'A comprehensive study of the orthography of the Uthmanic codex, historical vocalization, and its relation to oral transmission.',
          path: 'Quranic Path',
          stats: { duration: '30 Hrs', syllabus: 'Rasm al-Mus-haf', level: 'Core' }
        },
        {
          image: '/images/pillar-study.png',
          iconName: 'Book',
          title: 'Quranic Sciences & Tafsir Principles',
          tagline: 'Hermeneutics & Context of Revelation',
          desc: 'Study of the reasons for revelation, Meccan vs Medinan chapters, abrogation, compilation history, and classical exegesis methods.',
          path: 'Quranic Path',
          stats: { duration: '40 Hrs', syllabus: 'Sciences of Quran', level: 'Core' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'ShieldCheck',
          title: 'The Science of Waqf & Ibtida (Pauses)',
          tagline: 'Preserving Meaning in Recitation',
          desc: 'Master the rules of pauses and starts during recitation to maintain grammatical and theological structures of the verses.',
          path: 'Quranic Path',
          stats: { duration: '24 Hrs', syllabus: 'Rules of Waqf', level: 'Advanced' }
        }
      ]
    },
    arabic: {
      title: 'Learn Arabic Online — Structured 1-on-1 Paths',
      subtitle: 'Beginners, Quranic Arabic, Modern Standard Arabic & Classical Grammar',
      desc: 'Choose the right starting point in private 1-on-1 Zoom lessons: start from scratch with Arabic for Beginners, study Quranic Arabic to understand verses, speak practical Fusha in Modern Standard Arabic & Conversation, or advance into Nahw, Sarf, Balaghah, and Alfiyyah.',
      levels: [
        { num: '01', title: 'Level 1: Foundational Arabic & Conversation', desc: 'Building basic vocabulary, listening skills, writing Arabic letters, and engaging in simple daily dialogues.' },
        { num: '02', title: 'Level 2: Arabic Syntax & Parsing (I\'rab)', desc: 'Studying the nominal and verbal sentence, noun declensions, grammatical signs, and parsing rules in texts.' },
        { num: '03', title: 'Level 3: Morphology (Sarf) & Word Derivation', desc: 'Understanding word formulas, verb paradigms, scales, derivatives, and root structures to expand vocabulary.' },
        { num: '04', title: 'Level 4: Rhetoric (Balaghah) & Eloquence', desc: 'Studying figures of speech, semantics, and literary tropes to understand the miraculous style of the Quran.' }
      ],
      books: [
        { title: 'Al-Ajurrumiyyah in Arabic grammar', author: 'Imam Ibn Ajurrum', desc: 'The most popular foundational textbook on Arabic syntax and parsing rules.' },
        { title: 'Qatr al-Nada (Dewdrop & Wetness)', author: 'Imam Ibn Hisham al-Ansari', desc: 'An intermediate grammar manual that delves deeper into syntax and grammatical anomalies.' },
        { title: 'Al-Arabiyyah Bayna Yadayk', author: 'A board of leading linguists', desc: 'The strongest contemporary curriculum for non-native speakers to master the four language skills.' }
      ],
      outcomes: [
        'Speak classical Arabic (Fusha) with confidence without major grammatical errors.',
        'Parse complex sentences in the Quran and classical literature with accuracy.',
        'Analyze word derivations and morphology scales of verbs and nouns.',
        'Appreciate the eloquent rhetoric (Balaghah) and literary structures in the Quran.'
      ],
      teachers: [
        { name: 'Al-Azhar Classical Arabic Faculty', title: 'Grammar, Morphology & Rhetoric Specialists', credentials: ['Al-Azhar Faculty of Arabic Language Graduates', 'Structured Classical Text Instruction'], bio: 'Specialists in teaching Nahw, Sarf, Balaghah, and classical Arabic literature through progressive 1-on-1 Zoom lessons.' },
        { name: 'Arabic for Non-Native Speakers Faculty', title: 'Bilingual Instruction for Global Learners', credentials: ['Specialized in Teaching Arabic as a Foreign Language', 'Fluent Guidance in English & French'], bio: 'Focused on building reading comprehension, grammar accuracy, and natural Fusha fluency for international students.' }
      ],
      courses: [
        ...arabicCards('en'),
        {
          image: '/images/course_arabic.png',
          iconName: 'Languages',
          title: 'Arabic Grammar & Morphology',
          tagline: 'Key to the Sacred Texts',
          desc: 'Protect your tongue from errors and decode Arabic script by studying Al-Ajurrumiyyah and Qatr al-Nada (Syntax) and Matn al-Bina (Morphology).',
          path: 'Classical Arabic Path',
          stats: { duration: '50 Hrs', syllabus: 'Ajurrumiyyah & Conjugation', level: 'Essential' }
        },
        {
          image: '/images/course_literature.png',
          iconName: 'Feather',
          title: 'Literature, Rhetoric & Eloquence',
          tagline: 'Esthetics of Classical Arabic',
          desc: 'Appreciate the miraculous eloquence (Balaghah) of the Quran, pre-Islamic poetry, and classical prose to refine your literary taste.',
          path: 'Classical Arabic Path',
          stats: { duration: '45 Hrs', syllabus: 'Rhetoric & Odes', level: 'Literary' }
        },
        {
          image: '/images/article_grammar.png',
          iconName: 'Award',
          slug: 'alfiya-ibn-malik',
          title: 'Ibn Malik\'s Alfiyyah in Grammar',
          tagline: 'The Pinnacle of Arabic Grammar',
          desc: 'In-depth study of the legendary 1,000-line poem on syntax and morphology, training students to parse advanced Arabic structures.',
          path: 'Classical Arabic Path',
          stats: { duration: '80 Hrs', syllabus: 'Alfiyyah', level: 'Expert' }
        },
        {
          image: '/images/course_arabic.png',
          iconName: 'Compass',
          title: 'Arabic Philology & Semantics',
          tagline: 'Word Origins & Dictionaries',
          desc: 'Exploring the origins of Arabic, its unique semantic roots, word derivations, synonyms, and classical lexicology.',
          path: 'Classical Arabic Path',
          stats: { duration: '36 Hrs', syllabus: 'As-Sahibi by Tha\'alibi', level: 'Advanced' }
        },
        {
          image: '/images/course_literature.png',
          iconName: 'Layers',
          title: 'Arabic Metrics (Arud) & Poetics',
          tagline: 'Rhythms & Music of Classical Poetry',
          desc: 'Study of the 16 classical Arabic poetic meters established by Al-Khalil bin Ahmad, including practical scanning and rhyme rules.',
          path: 'Classical Arabic Path',
          stats: { duration: '30 Hrs', syllabus: 'Arud (Metrics)', level: 'Advanced' }
        },
        {
          image: '/images/course_arabic.png',
          iconName: 'BookOpen',
          title: 'Eloquent Prose & Creative Writing',
          tagline: 'Prose Composition & Rhetoric',
          desc: 'Practical training in composing eloquent Arabic prose, academic essays, and mastering classical public speaking and arguments.',
          path: 'Classical Arabic Path',
          stats: { duration: '32 Hrs', syllabus: 'Adab al-Katib', level: 'Core' }
        }
      ]
    },
    islamic: {
      title: 'Islamic Shariah Studies & Creed (Usul)',
      subtitle: 'Methodological Study According to the 4 Orthodox Schools',
      desc: 'Building a balanced and deep Shariah knowledge for the contemporary student by studying Islamic jurisprudence (Fiqh), creed (Aqidah), Prophetic biography (Seerah), and sciences of Hadith.',
      levels: [
        { num: '01', title: 'Level 1: Essential Fiqh of Worship & Creed', desc: 'Learning purification, prayer, fasting, zakat, and Hajj according to the student\'s chosen school, and core pillars of faith.' },
        { num: '02', title: 'Level 2: Prophetic Seerah & Islamic Etiquette', desc: 'Tracing the biography of the Prophet ﷺ from birth to death, studying his noble qualities, and moral character.' },
        { num: '03', title: 'Level 3: Principles of Jurisprudence (Usul)', desc: 'Learning the rules of legal deduction and how to extract legal rulings from primary texts (Quran, Sunnah).' },
        { num: '04', title: 'Level 4: Hadith Methodology & Classification', desc: 'Understanding validation of texts, chains of narration, compiler conditions, and rules of authenticity.' }
      ],
      books: [
        { title: 'Matn Abi Shuja\' in Shafi\'i Fiqh', author: 'Judge Abu Shuja\' al-Shafi\'i', desc: 'The authorized primer for beginners in Shafi\'i jurisprudence covering legal chapters.' },
        { title: 'Al-Aqidah al-Tahawiyyah', author: 'Imam Abu Ja\'far al-Tahawi', desc: 'The most consensus-based statement of Sunni theology agreed upon by classical scholars.' },
        { title: 'Al-Arba\'oon al-Nawawiyyah', author: 'Imam Yahya al-Nawawi', desc: 'A collection of 42 pivotal Hadiths encompassing core ethical, legal, and spiritual rules of Islam.' }
      ],
      outcomes: [
        'Perform all daily worship rituals according to structured, verified legal rulings.',
        'Understand the authentic creed of Sunni Islam and defend against misconceptions.',
        'Apply lessons from the Prophetic Seerah to personal character and societal morals.',
        'Read and understand classical Shariah literature using traditional keys.'
      ],
      teachers: [
        { name: 'Al-Azhar Jurisprudence & Usul Faculty', title: 'Four-Madhhab Fiqh & Legal Theory Specialists', credentials: ['Al-Azhar Faculty of Shariah Graduates', 'Accredited Classical Manuals'], bio: 'Structured teaching of Sunni jurisprudence across the four schools, connecting foundational texts to everyday practice.' },
        { name: 'Aqeedah, Hadith & Seerah Specialists', title: 'Usul al-Din & Prophetic Sciences Faculty', credentials: ['Al-Azhar Faculty of Usul al-Din Graduates', 'Classical Creed & Hadith Instruction'], bio: 'Dedicated to clear, balanced instruction in orthodox Sunni creed, Hadith sciences, and Prophetic biography.' }
      ],
      courses: [
        ...islamicCards('en'),
        {
          image: '/images/course_fiqh.png',
          iconName: 'Scale',
          title: 'Islamic Jurisprudence (Fiqh)',
          tagline: 'Worship & Transactions',
          desc: 'Acquire Islamic jurisprudence systematically according to one of the recognized schools of thought through primary manuals.',
          path: 'Shariah Path',
          stats: { duration: '48 Hrs', syllabus: 'Accredited Manuals', level: 'Academic' }
        },
        {
          image: '/images/course_aqidah.png',
          iconName: 'ShieldCheck',
          title: 'Islamic Creed (Aqidah)',
          tagline: 'Theology & Core Convictions',
          desc: 'Study authentic Sunni creed via classical texts to build sound conviction and address modern philosophy.',
          path: 'Shariah Path',
          stats: { duration: '36 Hrs', syllabus: 'Jawharah & Nasafiyyah', level: 'Theological' }
        },
        {
          image: '/images/course_usul.png',
          iconName: 'Compass',
          title: 'Principles of Jurisprudence (Usul al-Fiqh)',
          tagline: 'Legal Methodology & Deduction',
          desc: 'Rigorous study of legal methodology and the rules governing how rulings are extracted from primary texts (e.g. Al-Waraqat).',
          path: 'Shariah Path',
          stats: { duration: '44 Hrs', syllabus: 'Al-Waraqat & Al-Luma\'', level: 'Academic' }
        },
        {
          image: '/images/course_hadith.png',
          iconName: 'Shield',
          title: 'Hadith Sciences & Terminology',
          tagline: 'Rules of Narration Critique',
          desc: 'Critical study of hadith classification, chains of narrators (Isnad), grading standards, narrator reliability, and textual critique.',
          path: 'Shariah Path',
          stats: { duration: '40 Hrs', syllabus: 'Nukhbat al-Fikar', level: 'Core' }
        },
        {
          image: '/images/course_logic.png',
          iconName: 'BookOpen',
          title: 'Sunni Logic (Mantiq) & Theology',
          tagline: 'Reasoning & Scholarly Argumentation',
          desc: 'Study Al-Sullam al-Munawraq to cultivate critical reasoning, sound arguments, and understand structural definitions in scholarly literature.',
          path: 'Shariah Path',
          stats: { duration: '30 Hrs', syllabus: 'Munawraq', level: 'Advanced' }
        }
      ]
    },
    kids: {
      title: 'Youth & Kids Path of Islamic Identity',
      subtitle: 'Building Character & Memorizing Quran',
      desc: 'A comprehensive, age-appropriate path for children and youth (ages 5 to 18) to read the Quran fluently, memorize Juz Amma with Tajweed, learn worship mechanics, and acquire Islamic manners.',
      levels: [
        { num: '01', title: 'Level 1: Fluent Reading & Pronunciation', desc: 'Learning Arabic letters, pronunciation, and spelling to read Quran directly using the Qaida Nuraniyyah method.' },
        { num: '02', title: 'Level 2: Quran Memorization & Tajweed', desc: 'Memorizing Juz Amma with interactive correct pronunciation and basic Tajweed rules.' },
        { num: '03', title: 'Level 3: Worship Mechanics & Daily Adhab', desc: 'Practical training in Wudu, Salah, daily supplications, and essential morals like honesty and respect.' },
        { num: '04', title: 'Level 4: Stories of Prophets & Moral Models', desc: 'Exploring biographies of Prophets and Companions to build a strong Islamic identity.' }
      ],
      books: [
        { title: 'The phonetic Qaida Nuraniyyah method', author: 'Sheikh Nur Muhammad Haqqani', desc: 'The most universally recognized method to train children on accurate Quranic articulation.' },
        { title: 'Illustrated Book of Manners & Worship', author: 'Academy Academic Board', desc: 'An engaging, illustrated visual guide and quizzes to teach Fiqh and Adab to children.' },
        { title: 'Stories of the Prophets for Muslim Kids', author: 'Azhari Educators', desc: 'A collection of stories explaining the lives of Prophets in a simplified and moral way.' }
      ],
      outcomes: [
        'Read words and full sentences directly from the Quran independently.',
        'Memorize the entire Juz Amma with rhythmic and correct recitation.',
        'Perform daily prayers and ablutions correctly and independently.',
        'Demonstrate core Islamic ethics (truthfulness, respecting parents, kindness).'
      ],
      teachers: [
        { name: 'Youth Quran & Foundations Faculty', title: 'Child-Friendly Al-Azhar Educators', credentials: ['Al-Azhar Graduates in Islamic Education', 'Qaida Nuraniyyah & Structured Juz Amma'], bio: 'Patient, engaging 1-on-1 Zoom instruction tailored to children and teens to build confident Quran reading and love for study.' },
        { name: 'Dedicated Female Youth Instructors', title: 'Supportive Early-Learner Quran Specialists', credentials: ['Certified Female Al-Azhar Teachers', 'Experienced with Young Learners'], bio: 'Encouraging lessons tailored to each child\'s age and attention span, with clear progress updates for parents.' }
      ],
      courses: [
        {
          image: '/images/article_kids.png',
          iconName: 'BookOpen',
          title: 'Qaida Nuraniyyah & Reading Basics',
          tagline: 'Your First Step to Eloquent Reading',
          desc: 'Learn letters, correct points of articulation, and fluent Quran spelling using the Qaida Nuraniyyah methodology.',
          path: 'Youth Path',
          stats: { duration: '24 Hrs', syllabus: 'Qaida Nuraniyyah', level: 'Beginner' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'Book',
          title: 'Juz Amma Memorization & Tajweed',
          tagline: 'Quran Memorization for Kids',
          desc: 'Memorize and perfect short chapters of the Quran (Juz Amma) with basic practical Tajweed and consolidation loops.',
          path: 'Youth Path',
          stats: { duration: '32 Hrs', syllabus: 'Juz Amma & Recitation', level: 'Core' }
        },
        {
          image: '/images/course_fiqh.png',
          iconName: 'Award',
          title: 'Salah, Wudu & Practical Daily Adab',
          tagline: 'Practical Islamic Culte',
          desc: 'Step-by-step practical training for Wudu, Salah, daily remembrance, and good manners at home and school.',
          path: 'Youth Path',
          stats: { duration: '28 Hrs', syllabus: 'Fiqh & Manners for Kids', level: 'Core' }
        },
        {
          image: '/images/article_kids.png',
          iconName: 'Users',
          title: 'Stories of the Prophets & Qur\'anic Tales',
          tagline: 'Inspirational Historical Stories',
          desc: 'Exploring the lives of Prophets from Adam to Muhammad ﷺ, told in a captivating way to build role models for children.',
          path: 'Youth Path',
          stats: { duration: '30 Hrs', syllabus: 'Stories of the Prophets', level: 'Core' }
        },
        {
          image: '/images/course_quran.png',
          iconName: 'ShieldCheck',
          title: 'Daily Adhkar & Prophet\'s Supplications',
          tagline: 'Daily Fortress for Muslim Children',
          desc: 'Memorizing and practicing daily prayers (eating, sleeping, travel, morning/evening) to connect the child\'s heart to the Sunnah.',
          path: 'Youth Path',
          stats: { duration: '20 Hrs', syllabus: 'Illustrated Adhkar', level: 'Core' }
        },
        {
          image: '/images/course_fiqh.png',
          iconName: 'Award',
          title: 'Islamic Ethics & Noble Character',
          tagline: 'Building Strong Moral Identity',
          desc: 'Instilling essential moral values (honesty, truthfulness, respecting parents, kindness) using interactive stories and exercises.',
          path: 'Youth Path',
          stats: { duration: '24 Hrs', syllabus: 'Islamic Manners & Ethics', level: 'Educational' }
        }
      ]
    }
  }
};

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Award': return <Award className="w-5 h-5 text-gold-hi" />;
    case 'Scale': return <Scale className="w-5 h-5 text-gold-hi" />;
    case 'Languages': return <Languages className="w-5 h-5 text-gold-hi" />;
    case 'Shield': return <Shield className="w-5 h-5 text-gold-hi" />;
    case 'Compass': return <Compass className="w-5 h-5 text-gold-hi" />;
    case 'Feather': return <Feather className="w-5 h-5 text-gold-hi" />;
    case 'BookOpen': return <BookOpen className="w-5 h-5 text-gold-hi" />;
    case 'Book': return <Book className="w-5 h-5 text-gold-hi" />;
    case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-gold-hi" />;
    default: return <BookOpen className="w-5 h-5 text-gold-hi" />;
  }
};

export interface DbCourse {
  slug: string;
  image_url?: string | null;
  title?: Record<string, string> | null;
  short_description?: Record<string, string> | null;
  duration?: Record<string, string> | null;
  instructor?: Record<string, string> | null;
}

function cleanArabic(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670]/g, '').replace(/\u0640/g, '');
}

function compactCardCopy(text: string, maxChars = 54): string {
  const cleaned = cleanArabic(text).trim();
  if (cleaned.length <= maxChars) return cleaned;
  const slice = cleaned.slice(0, maxChars - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const base = lastSpace > 24 ? slice.slice(0, lastSpace) : slice;
  return `${base.replace(/[،,.;:\s]+$/, '')}.`;
}

function compactHeading(text: string, maxChars = 24): string {
  const cleaned = cleanArabic(text).trim();
  if (cleaned.length <= maxChars) return cleaned;
  const colonIdx = cleaned.indexOf(':');
  if (colonIdx > 6 && colonIdx <= maxChars) return cleaned.slice(0, colonIdx).trim();
  const slice = cleaned.slice(0, maxChars);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > 10 ? slice.slice(0, lastSpace) : slice).replace(/[،,.;:\-–—&\s]+$/, '');
}

const getTrackFromSlug = (slug: string): string => {
  const s = slug.toLowerCase();
  if (isIslamicFoundation(s)) {
    return 'islamic';
  }
  if (isArabicFoundation(s)) {
    return 'arabic';
  }
  if (['quran-tajweed', '10-qiraat', 'shatibiyyah-durrah', 'mushaf-script', 'quranic-sciences-tafsir', 'waqf-ibtida'].includes(s) || s.includes('quran') || s.includes('tajweed') || s.includes('qiraat') || s.includes('recitation')) {
    return 'quran';
  }
  if (['arabic-grammar', 'arabic-literature', 'alfiya-ibn-malik', 'arabic-philology', 'arabic-metrics', 'creative-writing'].includes(s) || s.includes('arabic') || s.includes('grammar') || s.includes('nahw') || s.includes('linguistics')) {
    return 'arabic';
  }
  if (['islamic-fiqh', 'islamic-creed', 'principles-of-fiqh', 'hadith-sciences', 'seerah', 'islamic-logic'].includes(s) || s.includes('islamic') || s.includes('fiqh') || s.includes('creed') || s.includes('hadith') || s.includes('shariah') || s.includes('aqidah') || s.includes('logic') || s.includes('seerah')) {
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
  } else if (locale === 'fr') {
    if (track === 'quran') return 'Parcours Coran';
    if (track === 'arabic') return 'Langue Arabe';
    if (track === 'islamic') return 'Sciences Islamiques';
    return 'Parcours Jeunesse';
  } else {
    if (track === 'quran') return 'Quranic Sciences Path';
    if (track === 'arabic') return 'Classical Arabic Path';
    if (track === 'islamic') return 'Shariah Path';
    return 'Youth Path';
  }
};

interface ProgramsPageProps {
  initialTrack: string;
  landing?: { title: string; description: string };
  startingPriceText?: string;
  campaignSocialProof?: React.ReactNode;
  campaignTuition?: Tuition;
  dbCourses: DbCourse[];
}

// Isolate the browser query read so the entire catalog can still be prerendered.
function CampaignQuerySync({ onChange }: { onChange: (value: string) => void }) {
  const params = useSearchParams();
  const query = params?.toString() ?? '';
  useEffect(() => {
    const campaign = new URLSearchParams();
    for (const [key, value] of new URLSearchParams(query)) {
      if (/^(utm_.+|gclid|gbraid|wbraid|gad_source|gad_campaignid|dclid|fbclid|msclkid|_gl)$/i.test(key)) {
        campaign.append(key, value);
      }
    }
    onChange(campaign.toString());
  }, [query, onChange]);
  return null;
}

export default function ProgramsPageClient({ initialTrack, landing, dbCourses, startingPriceText, campaignSocialProof, campaignTuition }: ProgramsPageProps) {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const [selectedTrack, setSelectedTrack] = useState(initialTrack);
  const [campaign, setCampaign] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const topic = selectedTrack === 'arabic' || selectedTrack === 'islamic' ? selectedTrack : 'quran';
  function localLink(path: string) {
    const suffix = campaign ? (path.includes('?') ? '&' : '?') + campaign : '';
    return localePath(locale, path + suffix);
  }
  const offer = campaignOfferCopy(locale);
  const bookingHref = localLink(`/book?topic=${topic}${campaignTuition ? '&offer=first-month-50' : ''}`);
  function courseBookingHref(slug: string, title: string) {
    const path = buildCourseBookingHref({ slug, title, track: getBookingTrackForSlug(slug) ?? topic });
    return localLink(campaignTuition ? campaignBookingHref(path) : path);
  }

  // Program-specific FAQs (concise 1-line triggers for fluid control metrics)
  const faqs = useMemo<FAQItem[]>(() => {
    const language = locale === 'ar' ? 'ar' : locale === 'fr' ? 'fr' : 'en';
    if (landing && (selectedTrack === 'quran' || selectedTrack === 'arabic' || selectedTrack === 'islamic')) {
      const common = {
        en: [
          { q: 'How does the free assessment work?', a: 'Start with a free assessment to discuss your goals and current level before arranging your live one-to-one Zoom classes.' },
          { q: 'Are completion certificates available?', a: 'The academy awards a signed certificate of completion after the required end-of-level assessment. An Ijaza follows its own qualification pathway.' },
        ],
        ar: [
          { q: 'كيف تتم جلسة التقييم المجانية؟', a: 'تبدأ بجلسة تقييم مجانية لمناقشة أهدافك ومستواك قبل ترتيب دروسك الفردية المباشرة عبر زووم.' },
          { q: 'هل تتوفر شهادات إتمام؟', a: 'تمنح الأكاديمية شهادة إتمام موقعة بعد اجتياز التقييم المطلوب للمستوى. وللإجازة مسار مستقل.' },
        ],
        fr: [
          { q: 'Comment se déroule l’évaluation gratuite ?', a: 'Une évaluation gratuite permet de discuter de vos objectifs et de votre niveau avant de planifier les cours individuels en direct sur Zoom.' },
          { q: 'Un certificat de fin de niveau est-il disponible ?', a: 'L’académie délivre un certificat signé après réussite de l’évaluation de fin de niveau. L’ijaza suit un parcours de qualification distinct.' },
        ],
      }[language];
      const byTrack = {
        quran: {
          en: [
            { q: 'Can adults start learning to read the Quran from the beginning?', a: 'Yes. Begin with foundational reading, then progress with your teacher according to your assessment.' },
            { q: 'Can I focus on Tajweed or memorization?', a: 'Choose a pathway for recitation, Tajweed and pronunciation, or Hifz with structured revision according to your goals.' },
            { q: 'Does completing Quran lessons automatically grant an Ijaza?', a: 'No. The Isnad pathway requires the prescribed recitation, fulfillment of its conditions and authorization by a qualified teacher.' },
          ],
          ar: [
            { q: 'هل يمكن للكبار تعلم قراءة القرآن من البداية؟', a: 'نعم، يمكنك البدء بأساسيات القراءة ثم التدرج مع معلمك وفق نتيجة التقييم.' },
            { q: 'هل يمكنني التركيز على التجويد أو الحفظ؟', a: 'اختر مسار التلاوة أو التجويد وتصحيح النطق أو الحفظ والمراجعة المنظمة وفق أهدافك.' },
            { q: 'هل يمنح إتمام دروس القرآن إجازة تلقائيًا؟', a: 'لا، يتطلب مسار الإسناد استيفاء شروطه وإتمام العرض المقرر وإذن الشيخ المجاز.' },
          ],
          fr: [
            { q: 'Un adulte peut-il apprendre à lire le Coran depuis le début ?', a: 'Oui. Commencez par les bases de la lecture puis progressez avec votre professeur selon votre évaluation.' },
            { q: 'Puis-je me concentrer sur le tajwid ou la mémorisation ?', a: 'Choisissez un parcours de récitation, de tajwid et de prononciation, ou de hifz avec révisions structurées selon vos objectifs.' },
            { q: 'La fin des cours de Coran donne-t-elle automatiquement une ijaza ?', a: 'Non. Le parcours d’isnad exige la récitation prescrite, le respect de ses conditions et l’accord d’un maître habilité.' },
          ],
        },
        arabic: {
          en: [
            { q: 'Do I need to know Arabic before starting?', a: 'The beginner pathway starts from the alphabet, vowel marks, reading and writing, without prior Arabic study.' },
            { q: 'Can I study Arabic to understand the Quran?', a: 'Yes. Quranic Arabic focuses on recurring vocabulary, roots and practical grammar to help you understand verses.' },
            { q: 'Do conversation lessons teach Fusha or a regional dialect?', a: 'The Modern Standard Arabic pathway focuses on Fusha, with speaking and listening practice and live correction.' },
          ],
          ar: [
            { q: 'هل يلزمني معرفة العربية قبل البدء؟', a: 'يبدأ مسار المبتدئين من الحروف والحركات والقراءة والكتابة دون الحاجة إلى دراسة سابقة.' },
            { q: 'هل يمكن دراسة العربية لفهم القرآن؟', a: 'نعم، يركز مسار العربية القرآنية على المفردات المتكررة والجذور والقواعد التطبيقية لفهم الآيات.' },
            { q: 'هل المحادثة بالفصحى أم باللهجة المحلية؟', a: 'يركز مسار العربية الفصحى المعاصرة على المحادثة والاستماع بالفصحى مع التصحيح المباشر.' },
          ],
          fr: [
            { q: 'Dois-je connaître l’arabe avant de commencer ?', a: 'Le parcours débutant aborde l’alphabet, les voyelles, la lecture et l’écriture sans études préalables.' },
            { q: 'Puis-je étudier l’arabe pour comprendre le Coran ?', a: 'Oui. L’arabe coranique privilégie le vocabulaire récurrent, les racines et la grammaire pratique pour comprendre les versets.' },
            { q: 'Les cours de conversation enseignent-ils la fousha ou un dialecte ?', a: 'Le parcours d’arabe standard moderne privilégie la fousha, la conversation, l’écoute et la correction en direct.' },
          ],
        },
        islamic: {
          en: [
            { q: 'Which Islamic studies subjects can I learn?', a: 'The program includes Aqeedah, Fiqh, Hadith, Tafsir and Prophetic Seerah, with foundational and more advanced courses.' },
            { q: 'Can I start Islamic studies as a beginner?', a: 'Yes. Begin with the foundations and use the initial assessment to select a course appropriate to your level.' },
            { q: 'Which schools of Fiqh are taught?', a: "The academy teaches jurisprudence according to the Maliki, Shafi'i, Hanafi and Hanbali schools with specialized teachers." },
          ],
          ar: [
            { q: 'ما العلوم الشرعية التي يمكنني دراستها؟', a: 'يشمل البرنامج العقيدة والفقه والحديث والتفسير والسيرة النبوية في مقررات تأسيسية ومتقدمة.' },
            { q: 'هل يمكنني البدء في العلوم الشرعية من الصفر؟', a: 'نعم، ابدأ بالأساسيات واستفد من التقييم الأول لاختيار المقرر المناسب لمستواك.' },
            { q: 'ما المذاهب الفقهية المتاحة؟', a: 'تقدم الأكاديمية دراسة الفقه وفق المذاهب المالكي والشافعي والحنفي والحنبلي مع معلمين متخصصين.' },
          ],
          fr: [
            { q: 'Quelles sciences islamiques puis-je étudier ?', a: 'Le programme comprend la aqida, le fiqh, le hadith, le tafsir et la sira, avec des cours de base et avancés.' },
            { q: 'Puis-je commencer les sciences islamiques en tant que débutant ?', a: 'Oui. Commencez par les fondements et choisissez un cours adapté à votre niveau après l’évaluation initiale.' },
            { q: 'Quelles écoles de fiqh sont enseignées ?', a: 'L’académie propose les écoles malikite, chafiite, hanafite et hanbalite avec des enseignants spécialisés.' },
          ],
        },
      };
      return [...byTrack[selectedTrack][language], ...common];
    }
    if (locale === 'ar') {
      return [
        { q: 'الجمع بين القرآن والعربية؟', a: 'نعم بالتأكيد. تتيح الأكاديمية تصميم جداول مخصصة تجمع بين حصص التجويد وحصص اللغة العربية بالتكامل حسب رغبة الطالب.' },
        { q: 'نظام التقييم والحصص؟', a: 'جميع دروسنا تقدم بشكل فردي 1-على-1 عبر زووم وتبدأ بحصة تقييم مجانية لتحديد مستواك وبناء خطتك.' },
        { q: 'شهادات إتمام معتمدة؟', a: 'نعم. تمنح الأكاديمية شهادة أكاديمية موقعة تفيد باجتياز الطالب للمستوى بنجاح بعد تخطي الاختبار التقييمي المقرر.' },
        { q: 'الحفظ والإجازة بالسند؟', a: 'يخضع طالب السند لبرنامج مكثف يبدأ بضبط المخارج ثم قراءة الختمة الكاملة غيبا على الشيخ المجاز لنيل الإجازة.' },
        { q: 'ملاءمة المناهج للأطفال؟', a: 'نعم، صمم مسار النشء ليناسب الأطفال من سن 5 سنوات عبر القاعدة النورانية الميسرة والوسائل التعليمية التفاعلية.' },
        { q: 'المذاهب الفقهية المتاحة؟', a: 'ندرس الفقه الإسلامي وفق المذاهب الأربعة الرئيسية المالكي والشافعي والحنفي والحنبلي بمتابعة شيوخ متخصصين.' },
      ];
    }
    if (locale === 'fr') {
      return [
        { q: 'Coran et arabe ensemble ?', a: 'Oui, tout à fait. L\'académie conçoit des emplois du temps combinant cours de Tajwid et cours d\'arabe selon votre rythme.' },
        { q: 'Déroulement des essais ?', a: 'Tous nos cours sont dispensés en privé 1-à-1 sur Zoom, débutant par un cours d\'essai gratuit.' },
        { q: 'Certificats délivrés ?', a: 'Oui. L\'académie délivre un certificat officiel de fin d\'études signé après réussite de l\'examen de fin de niveau.' },
        { q: 'Parcours Hifz et Ijaza ?', a: 'Après mémorisation complète, l\'élève récite l\'intégralité du Coran devant un Sheikh certifié pour obtenir son Ijaza.' },
        { q: 'Adapté aux enfants ?', a: 'Oui, le parcours jeunesse dès 5 ans utilise la méthode Qaida Nuraniyyah et des supports illustrés adaptés.' },
        { q: 'Écoles de Fiqh ?', a: 'Nous enseignons le Fiqh selon les quatre écoles orthodoxes Malikite, Chafiite, Hanafite et Hanbalite.' },
      ];
    }
    return [
      { q: 'Quran & Arabic together?', a: 'Yes, absolutely. We design customized schedules combining Tajweed and Arabic classes either together or on alternating days.' },
      { q: 'How do 1-on-1 trials work?', a: 'All classes are taught live 1-on-1 via Zoom, starting with a free assessment with an Al-Azhar scholar.' },
      { q: 'Completion certificates?', a: 'Yes. The academy awards an official signed certificate of completion upon passing the assessment exam at the end of each level.' },
      { q: 'Hifz & Ijaza process?', a: 'Once memorization is secure, students recite the entire Quran from memory to a certified Sheikh to receive connected Ijaza.' },
      { q: 'Suitable for kids?', a: 'Yes, the youth path for ages 5+ uses the Qaida Nuraniyyah method and illustrated guides for engaging study.' },
      { q: 'Fiqh schools taught?', a: 'We teach jurisprudence according to all four orthodox Sunni schools: Maliki, Shafi\'i, Hanafi, and Hanbali.' },
    ];
  }, [locale, landing, selectedTrack]);

  // Translation Labels
  const labels = useMemo(() => {
    if (locale === 'ar') {
      return {
        tag: 'البرامج والمناهج الأكاديمية',
        title: 'البرامج والمناهج الدراسية',
        subtitle: 'مسارات تعليمية وتلقي فردي مصمم لبناء هوية إسلامية رصينة وإتقان اللسان العربي وعلوم الوحي.',
        faqTag: 'الأسئلة الأكاديمية',
        faqTitle: 'الأسئلة الشائعة',
        faqSubtitle: 'كل ما تود معرفته عن نظام الدراسة والمناهج والاختبارات في الأكاديمية.',
        btnContact: 'تواصل معنا',
        btnBlog: 'المقالات',
        btnBook: 'التفاصيل',
        allPrograms: 'كل البرامج',
        btnTrackBook: 'احجز تقييم مجاني',
        btnCourseBook: 'احجز تقييم مجاني',
        ctaTitle: 'ابدأ رحلة التلقي اليوم',
        ctaDesc: 'اختر مسارك الأكاديمي وحدد أوقاتك المفضلة وابدأ رحلتك الفردية مع علماء الأزهر الشريف.',
        levelsHeader: 'المستويات الأربعة',
        coursesHeader: 'الدورات والمناهج المتاحة',
        booksHeader: 'المتون والكتب المقررة',
        outcomesHeader: 'مخرجات التعلم',
        teachersHeader: 'العلماء المشرفون',
        statDuration: 'المدة',
        statSyllabus: 'المقرر',
        statLevel: 'المستوى',
        tabs: {
          quran: 'القرآن والتجويد',
          arabic: 'اللغة العربية',
          islamic: 'العلوم الشرعية',
          kids: 'النشء والشباب',
        },
      };
    }
    if (locale === 'fr') {
      return {
        tag: 'PROGRAMMES ACADÉMIQUES',
        title: 'Programmes Académiques',
        subtitle: 'Parcours d\'apprentissage privés conçus pour maîtriser la langue arabe, le Coran et les sciences de la Shariah.',
        faqTag: 'QUESTIONS FRÉQUENTES',
        faqTitle: 'Questions Académiques',
        faqSubtitle: 'Tout ce que vous devez savoir sur le système d\'études, les examens et les certificats.',
        btnContact: 'Contacter',
        btnBlog: 'Articles',
        btnBook: 'Détails',
        allPrograms: 'Tous les programmes',
        btnTrackBook: landing ? 'Réserver un bilan gratuit' : 'Essai Gratuit',
        btnCourseBook: 'Bilan gratuit',
        ctaTitle: 'Démarrez Vos Études',
        ctaDesc: 'Choisissez votre parcours, définissez vos horaires et commencez vos cours particuliers avec des savants d\'Al-Azhar.',
        levelsHeader: 'Les 4 Niveaux',
        coursesHeader: 'Cours & Disciplines',
        booksHeader: 'Manuels Officiels',
        outcomesHeader: 'Compétences Acquises',
        teachersHeader: 'Savants Spécialisés',
        statDuration: 'Durée',
        statSyllabus: 'Manuel',
        statLevel: 'Niveau',
        tabs: {
          quran: 'Coran & Tajwid',
          arabic: 'Langue Arabe',
          islamic: 'Sciences Islamiques',
          kids: 'Jeunesse',
        },
      };
    }
    return {
      tag: 'ACADEMIC PATHS & CURRICULUM',
      title: 'Academic Programs',
      subtitle: 'Customized private 1-on-1 pathways designed to build strong Islamic literacy, classical Arabic mastery, and theological depth.',
      faqTag: 'CURRICULAR FAQS',
      faqTitle: 'Academic FAQs',
      faqSubtitle: 'Everything you need to know about class structures, textbooks, and assessment procedures.',
      btnContact: 'Contact Us',
      btnBlog: 'Articles',
      btnBook: 'Details',
      allPrograms: 'All programs',
      btnTrackBook: landing ? 'Book a free assessment' : 'Book Free Trial',
      btnCourseBook: 'Free assessment',
      ctaTitle: 'Begin Traditional Study',
      ctaDesc: 'Choose your academic path, select your preferred hours, and start private study with Al-Azhar graduate scholars.',
      levelsHeader: 'Four Developmental Levels',
      coursesHeader: 'Courses & Study Programs',
      booksHeader: 'Prescribed Textbooks',
      outcomesHeader: 'Learning Outcomes',
      teachersHeader: 'Specialized Faculty',
      statDuration: 'Duration',
      statSyllabus: 'Syllabus',
      statLevel: 'Level',
      tabs: {
        quran: 'Quran & Tajweed',
        arabic: 'Arabic Linguistics',
        islamic: 'Islamic Studies',
        kids: 'Youth & Kids',
      },
    };
  }, [locale, landing]);

  const activeTrackData = useMemo(() => {
    const staticTrack = ACADEMIC_DATABASE[locale]?.[selectedTrack] || ACADEMIC_DATABASE.en[selectedTrack];
    if (!staticTrack) return null;

    // Filter dbCourses for the active track (exclude redirected duplicate slug 'seerah')
    const trackDbCourses = dbCourses.filter(
      c => c.slug !== 'seerah' && getTrackFromSlug(c.slug) === selectedTrack && !isCombinedCourse(c.slug, c.title),
    );

    // Build the merged list of courses
    const mergedCourses = staticTrack.courses.map(staticCourse => {
      const slug = staticCourse.slug || COURSE_SLUG_MAP[staticCourse.title] || 'quran-tajweed';
      const matchingDbCourse = trackDbCourses.find(c => c.slug === slug);

      if (matchingDbCourse) {
        return {
          ...staticCourse,
          slug,
          title: matchingDbCourse.title?.[locale] || matchingDbCourse.title?.en || staticCourse.title,
          desc: matchingDbCourse.short_description?.[locale] || matchingDbCourse.short_description?.en || staticCourse.desc,
          image: matchingDbCourse.image_url || staticCourse.image,
          stats: {
            ...staticCourse.stats,
            duration: matchingDbCourse.duration?.[locale] || matchingDbCourse.duration?.en || staticCourse.stats.duration,
          }
        };
      }
      return {
        ...staticCourse,
        slug
      };
    });

    // Now find any dbCourses that are NOT in the static list
    const existingSlugs = new Set(mergedCourses.map(course => course.slug));
    const newDbCourses = trackDbCourses.filter(course => !existingSlugs.has(course.slug));

    // Map new dbCourses to CourseData structure
    const mappedNewCourses: (CourseData & { slug: string })[] = newDbCourses.map(c => {
      return {
        slug: c.slug,
        image: c.image_url || '/images/course_default.png',
        iconName: 'BookOpen',
        title: c.title?.[locale] || c.title?.en || '',
        tagline: locale === 'ar' ? 'مقرر جديد' : (locale === 'fr' ? 'Nouveau Cours' : 'New Course'),
        desc: c.short_description?.[locale] || c.short_description?.en || '',
        path: getTrackTitle(selectedTrack, locale),
        stats: {
          duration: c.duration?.[locale] || c.duration?.en || '',
          syllabus: c.instructor?.[locale] || c.instructor?.en || (isRtl ? 'منهج الأكاديمية' : 'Academy Syllabus'),
          level: isRtl ? 'تأسيسي' : 'Core'
        }
      };
    });

    return {
      ...staticTrack,
      courses: [...mergedCourses, ...mappedNewCourses]
    };
  }, [locale, selectedTrack, dbCourses, isRtl]);

  if (!activeTrackData) return null;

  const overview = (
    <>
      {/* Part A: Track Overview Description Card */}
      <div
        className="bg-white border border-gold-muted/20 rounded-3xl p-6 lg:p-8 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div>
          <span className={`inline-block pf-type-micro uppercase tracking-widest text-[#7A5C12] font-bold mb-2 pb-1 border-b border-gold-muted/25 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {cleanArabic(activeTrackData.subtitle)}
          </span>
          <h2 className={`pf-type-h2 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {cleanArabic(activeTrackData.title)}
          </h2>
          <p className={`pf-type-caption md:text-[15px] leading-relaxed pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
            {cleanArabic(activeTrackData.desc)}
          </p>
        </div>
        <div className="shrink-0 w-full md:w-auto">
          <Link
            href={bookingHref}
            className={`btn-gold pf-control rounded-full uppercase tracking-wider font-bold w-full md:w-auto hover:scale-[1.03] transition-transform ${isRtl ? 'font-cairo' : 'font-dm'}`}
          >
            {campaignTuition ? offer.trial : labels.btnTrackBook}
          </Link>
        </div>
      </div>

      {/* Part B: Timeline of Academic Levels (2x2 for comfortable prose measure) */}
      <div>
        <div className="flex items-center gap-3 mb-8 border-b border-gold-muted/20 pb-4">
          <Layers className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />
          <h2 className={`pf-type-h2 text-midnight font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {labels.levelsHeader}
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {activeTrackData.levels.map((level) => (
            <div
              key={level.num}
              className="bg-white border border-gold-muted/20 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-gold/45 hover:-translate-y-1 transition-all duration-300 group text-start relative"
            >
              <span className="absolute top-5 right-5 rtl:right-auto rtl:left-5 font-cormorant pf-type-h2 font-bold text-[#7A5C12]">
                {level.num}
              </span>
              <div className="w-9 h-9 rounded-full bg-ivory border border-gold-muted/20 flex items-center justify-center mb-3.5">
                <Award className="w-4 h-4 text-[#7A5C12]" aria-hidden="true" />
              </div>
              <h3 className={`pf-type-h3 text-midnight font-bold mb-1.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {compactHeading(level.title, 24)}
              </h3>
              <p className={`pf-type-caption pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {cleanArabic(level.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <article className={`min-h-screen bg-ivory text-midnight overflow-x-clip ${landing && (initialTrack === 'quran' || initialTrack === 'islamic' || initialTrack === 'arabic') ? 'campaign-program-catalog' : ''}`}>
      <Suspense fallback={null}><CampaignQuerySync onChange={setCampaign} /></Suspense>
      {landing ? (
        <section className="relative overflow-hidden border-b border-gold-hi/30 bg-gradient-to-br from-[#122038] to-[#091521] pt-24 pb-8 md:pt-32 md:pb-12 text-parchment text-center">
          <script type="application/ld+json" dangerouslySetInnerHTML={{
            __html: serializeJsonLd(buildCourseItemListNode(locale, activeTrackData.courses.map(course => ({
              name: course.title, description: course.desc, route: `/programs/${course.slug}`,
            })))).replace(/</g, '\\u003c'),
          }} />
          <div aria-hidden="true" className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] invert opacity-[0.05] pointer-events-none" />
          <div className="pf-wrap relative">
            <Link href={localLink('/programs')} className={`inline-flex items-center gap-2 pf-type-caption text-gold-hi hover:underline ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {isRtl ? <ArrowRight size={15} aria-hidden="true" /> : <ArrowLeft size={15} aria-hidden="true" />}
              {labels.allPrograms}
            </Link>
            <h1 className={`pf-type-h1 mt-2 mb-3 text-balance ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {landing.title}
            </h1>
            <p className={`pf-type-caption max-w-xl mx-auto text-parchment/90 text-balance ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {landing.description}
            </p>
            {initialTrack === 'quran' || initialTrack === 'arabic' || initialTrack === 'islamic' ? (
              <div className="mt-3 flex justify-center">
                <CampaignTeacherBadge locale={locale} islamic={initialTrack === 'islamic'} />
              </div>
            ) : null}
            {campaignTuition && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <p className="text-sm font-semibold text-[#E9C66C]">{offer.headline}</p>
                {startingPriceText && (
                  <div className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12.5px] leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    <span aria-hidden="true" className="hidden lg:inline text-[#D4A843]/60">·</span>
                    <span className="font-semibold text-[#E9C66C]">{startingPriceText.split(' · ')[0]}</span>
                    <span aria-hidden="true" className="lg:hidden text-[#D4A843]/60">·</span>
                    <span className="lg:hidden text-parchment/90">{startingPriceText.split(' · ')[1]}</span>
                    <Link href={campaignTuition ? '#campaign-plans' : localLink('/pricing')} className="inline-flex min-h-6 items-center gap-1 font-semibold text-[#E9C66C] hover:text-parchment hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C66C]">
                      {isRtl ? 'الخطط والأسعار' : locale === 'fr' ? 'Voir les tarifs' : 'View plans'}
                      {isRtl ? <ArrowLeft size={12} aria-hidden="true" /> : <ArrowRight size={12} aria-hidden="true" />}
                    </Link>
                  </div>
                )}
              </div>
            )}
            <Link data-campaign-hero-booking={campaignTuition ? 'true' : undefined} href={bookingHref} prefetch={false} className={`btn-gold pf-control rounded-full mt-5 min-h-11! px-6! hover:scale-[1.03] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {campaignTuition ? offer.trial : labels.btnTrackBook}
              {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
            </Link>
            {!campaignTuition && startingPriceText && (
              <div className={`mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12.5px] leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {!campaignTuition && (
                  <>
                    <span className="font-semibold text-[#E9C66C]">{startingPriceText.split(' · ')[0]}</span>
                    <span aria-hidden="true" className="text-[#D4A843]/60">·</span>
                    <span className="text-parchment/90">{startingPriceText.split(' · ')[1]}</span>
                  </>
                )}
                <Link href={campaignTuition ? '#campaign-plans' : localLink('/pricing')} className="inline-flex min-h-6 items-center gap-1 font-semibold text-[#E9C66C] hover:text-parchment hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C66C]">
                  {isRtl ? 'الخطط والأسعار' : locale === 'fr' ? 'Voir les tarifs' : 'View plans'}
                  {isRtl ? <ArrowLeft size={12} aria-hidden="true" /> : <ArrowRight size={12} aria-hidden="true" />}
                </Link>
              </div>
            )}
          </div>
        </section>
      ) : (
        <section className="relative min-h-[82vh] bg-[#091521] flex flex-col justify-center pt-32 pb-20 overflow-hidden border-b border-gold-hi/25">
          <ParallaxBackground src="/images/about-us-bg.webp" className="md:bg-[length:100%_100%]" />

          <div className="absolute inset-0 bg-gradient-to-b from-[#0b162c]/82 via-[#0e1d3a]/68 to-[#091521]/92 pointer-events-none z-0" aria-hidden="true" />
          <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:120px_120px] opacity-[0.04] filter invert pointer-events-none z-0" aria-hidden="true" />
          <MotionLoop className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[280px] rounded-full bg-[#D4A843]/[0.09] blur-[120px] animate-soft-pulse pointer-events-none z-0" aria-hidden="true" />

          <div
            className="pf-wrap relative z-10 text-center flex flex-col justify-center items-center"
          >
            <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {labels.tag}
            </span>

            <h1 className={`pf-type-h1 text-parchment max-w-3xl mx-auto mb-5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {labels.title}
            </h1>

            <div className="flex flex-col items-center justify-center my-4 max-w-2xl">
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-hi to-transparent mb-4" aria-hidden="true" />
              <div dir="rtl" className="text-[#D4A843] font-amiri pf-type-h3 mb-2 select-none font-bold">
                ﴿اقرأ باسم ربك الذي خلق﴾
              </div>
              <span className="pf-type-caption text-parchment uppercase tracking-wider font-semibold">
                {isRtl ? 'سورة العلق: 1' : 'Surah Al-Alaq: 1'}
              </span>
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-hi to-transparent mt-4" aria-hidden="true" />
            </div>

            <p className={`text-[15px] md:text-[16px] leading-relaxed max-w-2xl mx-auto text-parchment/90 mt-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {labels.subtitle}
            </p>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none" aria-hidden="true">
            <MotionLoop className="w-full h-full bg-gradient-to-r from-transparent via-gold-hi/55 via-white/75 via-gold-hi/55 to-transparent bg-[length:200%_100%] animate-gold-shimmer" />
          </div>
        </section>
      )}

      {campaignSocialProof}
      {campaignTuition && <CampaignPricing locale={locale} tuition={campaignTuition} bookingHref={bookingHref} />}

      {/* ── SECTION 2: INTERACTIVE PROGRAMS SWITCHER & VIEW ── */}
      <section id="programs-catalog-section" className={`bg-[#FDFAF3] relative z-10 border-b border-gold-muted/15 ${landing ? 'pt-7 pb-16 lg:pt-10 lg:pb-20' : 'py-16 lg:py-20'}`}>
        <div className="pf-wrap">
          {!landing && (
            <div
              className="flex flex-wrap items-center justify-center gap-3 mb-12"
              role="tablist"
              aria-label={labels.tag}
            >
              {Object.entries(labels.tabs).map(([key, name]) => {
                const isActive = selectedTrack === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedTrack(key)}
                    className={`pf-control rounded-full uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#091521] text-parchment border border-[#091521] shadow-md'
                        : 'bg-white text-[#3A332A] border border-gold-muted/25 hover:border-gold hover:text-midnight shadow-sm'
                    } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Program Dashboard Container */}
          <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={selectedTrack}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-16 text-start"
          >
            {!landing && overview}

            {/* Part C: Offered Courses & Study Programs (Preserved 3-column luxury grid) */}
            <div>
              <div className={`flex items-center gap-3 border-b border-gold-muted/20 ${landing ? 'mb-5 pb-3' : 'mb-8 pb-4'}`}>
                <BookOpen className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />
                <h2 className={`pf-type-h2 text-midnight font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {labels.coursesHeader}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {activeTrackData.courses.map((course, idx) => (
                  <div
                    key={idx}
                    className={`bg-white border border-gold-muted/20 rounded-3xl p-0 shadow-[0_8px_30px_rgba(139,115,85,0.08)] hover:border-gold hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(139,115,85,0.14)] transition-all duration-500 relative overflow-hidden group flex flex-col justify-between text-start campaign-catalog-card ${idx >= 3 ? 'campaign-deferred-card' : ''}`}
                  >
                    <div className="absolute top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20 opacity-80 group-hover:opacity-100 z-20" aria-hidden="true" />
                    <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[url('/images/pattern-8star.svg')] bg-contain bg-no-repeat opacity-[0.02] group-hover:opacity-[0.06] transition-all duration-700 pointer-events-none" aria-hidden="true" />

                    <div>
                      <div className="relative h-48 w-full overflow-hidden rounded-t-[1.4rem] bg-[#091521]">
                        <Image
                          src={resolveOptimizedImage(course.image)}
                          loading={landing && idx === 0 ? 'eager' : 'lazy'}
                          fetchPriority={landing && idx === 0 ? 'high' : idx >= 3 ? 'low' : 'auto'}
                          alt={course.imageAlt || cleanArabic(course.title)}
                          width={640}
                          height={384}
                          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 30vw"
                          quality={75}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-midnight/20 to-transparent pointer-events-none" aria-hidden="true" />
                        <span className="absolute top-4 left-4 rtl:left-auto rtl:right-4 pf-type-micro uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-gold-hi/35 bg-[#091521] text-[#D4A843] font-dm z-10">
                          {cleanArabic(course.path)}
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-start justify-between gap-3 mb-1.5">
                          <h3 className={`pf-type-h3 line-clamp-2 min-h-[2.6em] min-w-0 break-words text-midnight font-bold group-hover:text-[#7A5C12] transition-colors duration-300 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                            {course.title}
                          </h3>
                          <div className="p-2 bg-gold-muted/10 rounded-xl border border-gold-muted/20 text-[#7A5C12] shrink-0">
                            {getIcon(course.iconName)}
                          </div>
                        </div>

                        <span className={`block pf-type-micro text-[#7A5C12] font-semibold mb-2.5 uppercase tracking-wider ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {cleanArabic(course.tagline)}
                        </span>

                        <p className={`pf-type-caption text-[#3A332A] mb-4 line-clamp-3 break-words ${isRtl ? 'font-noto' : 'font-lora'}`}>
                          {course.desc}
                        </p>

                        <div className="grid grid-cols-3 gap-2 py-2.5 px-2 border-t border-b border-gold-muted/20 text-center bg-[#FDFAF3] rounded-xl">
                          <div className="space-y-0.5">
                            <span className="block pf-type-micro uppercase tracking-wider text-[#4A4035] font-semibold font-dm">
                              {labels.statDuration}
                            </span>
                            <span className={`block pf-type-caption text-[#7A5C12] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              {cleanArabic(course.stats.duration)}
                            </span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="block pf-type-micro uppercase tracking-wider text-[#4A4035] font-semibold font-dm">
                              {labels.statSyllabus}
                            </span>
                            <span className={`block pf-type-caption text-[#7A5C12] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              {cleanArabic(course.stats.syllabus)}
                            </span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="block pf-type-micro uppercase tracking-wider text-[#4A4035] font-semibold font-dm">
                              {labels.statLevel}
                            </span>
                            <span className={`block pf-type-caption text-[#7A5C12] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              {cleanArabic(course.stats.level)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={`px-5 pb-5 flex items-center justify-between ${landing ? 'flex-wrap gap-2' : 'gap-4'}`}>
                      <Link
                        href={localLink(`/programs/${course.slug}`)}
                        className={`pf-control whitespace-nowrap rounded-full border border-gold-muted/30 bg-[#FDFAF3] text-midnight hover:border-gold hover:text-[#7A5C12] transition-all duration-300 ${isRtl ? 'font-cairo' : 'font-dm'}`}
                      >
                        <span>{labels.btnBook}</span>
                        {isRtl ? (
                          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        )}
                      </Link>

                      {landing ? (
                        <Link
                          href={courseBookingHref(course.slug, course.title)}
                          prefetch={false}
                          aria-label={`${campaignTuition ? offer.trial : labels.btnTrackBook} — ${cleanArabic(course.title)}`}
                          className={`btn-gold pf-control rounded-full min-h-11! grow sm:grow-0 ${isRtl ? 'font-cairo' : 'font-dm'}`}
                        >
                          {campaignTuition ? offer.trial : labels.btnCourseBook}
                        </Link>
                      ) : (
                        <div className="hidden xl:flex w-10 h-10 items-center justify-center select-none pointer-events-none shrink-0">
                          <Image
                            src="/logo-new.webp"
                            fetchPriority="low"
                            alt=""
                            aria-hidden="true"
                            width={40}
                            height={40}
                            className="object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {landing && overview}

            {/* Part D: Prescribed Books & Primers */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8 border-b border-gold-muted/20 pb-4">
                <Book className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />
                <h2 className={`pf-type-h2 text-midnight font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {labels.booksHeader}
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeTrackData.books.map((book) => (
                  <motion.div
                    key={book.title}
                    variants={fadeInUp}
                    className="bg-white border border-gold-muted/20 rounded-2xl p-5 flex gap-4 hover:border-gold/50 hover:-translate-y-1 shadow-sm hover:shadow-md transition-all duration-300 text-start"
                  >
                    <div className="w-11 h-11 bg-ivory border border-gold-muted/20 rounded-xl flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className={`pf-type-h3 text-midnight font-bold mb-1 ${isRtl ? 'font-amiri' : 'font-dm'}`}>
                        {compactHeading(book.title, 20)}
                      </h3>
                      <span className={`block pf-type-micro text-[#7A5C12] font-bold mb-2 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {isRtl ? `تأليف: ${cleanArabic(book.author)}` : `By ${cleanArabic(book.author)}`}
                      </span>
                      <p className={`pf-type-caption text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                        {compactCardCopy(book.desc, 54)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Part E: Outcomes and Scholars Panel */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className="grid grid-cols-1 xl:grid-cols-2 gap-8 pt-4"
            >
              {/* Outcomes Card */}
              <motion.div variants={fadeInUp} className="bg-white border border-gold-muted/20 rounded-3xl p-6 lg:p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-5 border-b border-gold-muted/15 pb-4">
                  <ShieldCheck className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />
                  <h2 className={`pf-type-h2 text-midnight font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {labels.outcomesHeader}
                  </h2>
                </div>
                <div className="space-y-3.5">
                  {activeTrackData.outcomes.map((out, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-start">
                      <CheckCircle2 size={17} className="text-[#7A5C12] shrink-0 mt-0.5" aria-hidden="true" />
                      <p className={`pf-type-caption pf-measure text-[#1C1C1E] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                        {cleanArabic(out)}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Specialized Faculty Board */}
              <motion.div variants={fadeInUp} className="bg-white border border-gold-muted/20 rounded-3xl p-6 lg:p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-5 border-b border-gold-muted/15 pb-4">
                  <Users className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />
                  <h2 className={`pf-type-h2 text-midnight font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {labels.teachersHeader}
                  </h2>
                </div>
                <div className="space-y-5">
                  {activeTrackData.teachers.map((teach) => (
                    <div key={teach.name} className="flex gap-4 items-start text-start">
                      <div className="w-10 h-10 rounded-full bg-ivory border border-gold-muted/20 flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className={`pf-type-h3 text-midnight font-bold mb-1 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {compactHeading(teach.name, 26)}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-1 pf-type-micro bg-[#FDFAF3] text-[#7A5C12] px-2 py-0 rounded-full border border-gold-muted/30 font-dm">
                            <Star size={12} className="fill-gold text-[#7A5C12] shrink-0" aria-hidden="true" />
                            {isRtl ? 'أزهري' : 'Azhari'}
                          </span>
                          <span className={`text-[13px] text-[#4A4035] font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {cleanArabic(teach.title)}
                          </span>
                        </div>
                        <p className={`pf-type-caption pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                          {cleanArabic(teach.bio)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── SECTION 3: FAQ ACCORDION SECTION ── */}
      <section className="bg-white py-16 lg:py-20 relative z-10 border-b border-gold-muted/15">
        <div className="pf-wrap">
          <motion.div
            className="max-w-3xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <div className="text-center mb-12">
              <motion.span variants={fadeInUp} className={`inline-flex items-center gap-2 pf-type-micro uppercase tracking-widest text-[#7A5C12] font-bold mb-3 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                {labels.faqTag}
              </motion.span>
              <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-midnight font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {labels.faqTitle}
              </motion.h2>
              <motion.p variants={fadeInUp} className={`pf-type-caption md:text-[15px] pf-measure mx-auto text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {labels.faqSubtitle}
              </motion.p>
            </div>

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="border border-gold-muted/20 rounded-2xl overflow-hidden hover:border-gold/45 transition-all duration-300 bg-[#FDFAF3]"
                >
                  <button
                    type="button"
                    aria-expanded={activeFaq === idx}
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full pf-control justify-between text-start font-semibold text-midnight hover:text-[#7A5C12] cursor-pointer transition-colors bg-[#FDFAF3]"
                  >
                    <span className={`pf-type-label font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {cleanArabic(faq.q)}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-[#7A5C12] transition-transform duration-300 shrink-0 ${activeFaq === idx ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {activeFaq === idx && (
                    <div className={`px-6 pb-5 pt-4 border-t border-gold-muted/15 bg-white text-[#3A332A] pf-type-caption pf-measure ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {cleanArabic(faq.a)}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: HIGH-CONVERSION CTA BOARD ── */}
      <section className="relative py-16 lg:py-20 bg-[#091521] text-parchment overflow-hidden border-b border-gold-hi/20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.04] pointer-events-none" aria-hidden="true" />
        <MotionLoop className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[240px] rounded-full bg-[#D4A843]/[0.1] blur-[110px] animate-soft-pulse pointer-events-none" aria-hidden="true" />
        <motion.div
          className="pf-wrap text-center relative z-10"
          variants={staggerContainer}
          initial={false}
          animate="visible"
        >
          <motion.div
            variants={scaleIn}
            className="w-14 h-14 mx-auto mb-5 rounded-2xl glass-dark-card border border-[#D4A843]/40 flex items-center justify-center shadow-[0_8px_28px_rgba(212,168,67,0.18)]"
          >
            <ManuscriptOpenSvg className="w-7 h-7 text-[#D4A843]" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-parchment font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {labels.ctaTitle}
          </motion.h2>
          <motion.p variants={fadeInUp} className={`text-[15px] leading-relaxed pf-measure mx-auto text-parchment/90 mb-8 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {labels.ctaDesc}
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Link
              href={bookingHref}
              className={`btn-gold pf-control rounded-full font-bold uppercase tracking-wider hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 ${isRtl ? 'font-cairo' : 'font-dm'}`}
            >
              <span>{campaignTuition ? offer.trial : labels.btnTrackBook}</span>
              {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Academic office and further reading */}
      <section className="py-10 bg-[#FDFAF3] border-b border-gold-muted/15 z-10 relative">
        <div className="pf-wrap mb-5 text-center">
          <h2 className="pf-type-h2 text-midnight font-bold">{isRtl ? 'ما زلت تفكر؟' : locale === 'fr' ? 'Vous hésitez encore ?' : 'Still deciding?'}</h2>
          <p className="mt-2 text-[#4A4035]">{isRtl ? 'تواصل مع المكتب الأكاديمي أو اقرأ عن طريقة الدراسة.' : locale === 'fr' ? 'Contactez le service pédagogique ou découvrez le déroulement des cours.' : 'Talk to the academic office, or read how the classes work.'}</p>
        </div>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="pf-wrap flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href={localePath(locale, '/contact')}
            className={`pf-control whitespace-nowrap rounded-full border border-gold-muted/35 bg-white shadow-sm hover:border-gold hover:text-[#7A5C12] transition-all duration-300 text-midnight font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}
          >
            <Mail size={16} className="text-[#7A5C12]" aria-hidden="true" />
            <span>{labels.btnContact}</span>
            {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
          </Link>

          <Link
            href={localePath(locale, '/blog')}
            className={`pf-control whitespace-nowrap rounded-full border border-gold-muted/35 bg-white shadow-sm hover:border-gold hover:text-[#7A5C12] transition-all duration-300 text-midnight font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}
          >
            <BookOpen size={16} className="text-[#7A5C12]" aria-hidden="true" />
            <span>{labels.btnBlog}</span>
            {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
          </Link>
        </motion.div>
      </section>
    </article>
  );
}
