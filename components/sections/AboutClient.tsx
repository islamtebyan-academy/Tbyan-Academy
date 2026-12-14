'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import React from 'react';
import Link from '@/components/ui/PublicLink';
import { motion, type Variants } from 'framer-motion';
import ParallaxBackground from '@/components/ui/ParallaxBackground';
import {
  BookOpen,
  ShieldCheck,
  Languages,
  CheckCircle2,
  Quote,
  Award,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { CalendarCheckSvg } from '@/components/ui/AcademyIcons';
import { localePath } from '@/lib/seo';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

interface AboutClientProps {
  settings: Record<string, Record<string, string> | undefined>;
  locale: string;
}

function stripHarakat(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670]/g, '').replace(/\u0640/g, '');
}

export default function AboutClient({ settings, locale }: AboutClientProps) {
  const isRtl = locale === 'ar';

  const getVal = (key: string, defaultVal = '') => {
    const raw = settings[key]?.[locale] || settings[key]?.['en'] || defaultVal;
    return stripHarakat(raw || defaultVal);
  };

  const defaults = {
    ar: {
      heroTag: 'الإرث الأكاديمي ومنهج التلقي',
      heroTitle: 'رسالتنا ومنهج التلقي',
      heroSubtitle: 'أكاديمية علمية متخصصة في تعليم القرآن الكريم واللغة العربية والعلوم الشرعية بالسند المتصل مع نخبة من خريجي جامعة الأزهر الشريف.',
      heroVerse: '«وقل رب زدني علما»',
      heroVerseSource: 'سورة طه: 114',
      philosophyTitle: 'فلسفة التلقي والإسناد',
      philosophySubtitle: 'الأصالة العلمية في العصر الرقمي',
      philosophyText: 'نجمع بين شرف المشافهة بالسند المتصل وانضباط المنهج الأكاديمي المعاصر لطلاب العلم حول العالم.',
      philosophyFooter: 'منهج الأزهر الشريف',
      storyTag: 'قصتنا ورسالتنا',
      storyTitle: 'إحياء منهج المشافهة والتلقي',
      storyText1: 'تأسست الأكاديمية لتسد الفجوة بين التعليم الشرعي الأصيل واحتياجات الجاليات المسلمة وطلاب العلم في العالم، عبر دروس فردية مباشرة مع معلمين مجازين.',
      storyText2: 'كل حصة تدار بانضباط أكاديمي ومتابعة دقيقة لمخارج الحروف وفهم المتون المعتمدة باللغات العربية والإنجليزية والفرنسية.',
      missionTag: 'رؤيتنا ورسالتنا',
      missionTitle: 'بناء طالب علم متمكن',
      missionIntro: 'نعمل على تمكين كل طالب من تلاوة كتاب الله بإتقان وفهم العلوم الشرعية واللسان العربي عبر منهج متدرج واضح الأهداف.',
      missionPoints: [
        { title: 'السند المتصل', desc: 'تلق مباشر على يد قراء وعلماء مجازين بأسانيد متصلة عالية.' },
        { title: 'تدرج المتون', desc: 'دراسة المتون التأسيسية المعتمدة من المبتدئ حتى التخصص.' },
        { title: 'تعليم ثنائي اللغة', desc: 'شرح واضح باللغة العربية والإنجليزية والفرنسية لترسيخ الفهم.' },
      ],
      pillarsTag: 'ركائزنا الأربع',
      pillarsTitle: 'دعائم التميز الأكاديمي',
      pillarsSubtitle: 'أربعة أصول علمية تحكم كل مسار دراسي وتضمن جودة التحصيل.',
      pillars: [
        { title: 'أصالة المنهج', desc: 'اعتماد المتون المعتبرة والشروح الموثقة في القرآن واللغة والفقه.' },
        { title: 'إشراف فردي 1-على-1', desc: 'اهتمام كامل بكل طالب وتصحيح فوري للتلاوة والنطق والفهم.' },
        { title: 'معايير اختيار صارمة', desc: 'اختيار المعلمين عبر أربع مراحل من التدقيق العلمي والتربوي.' },
        { title: 'جسر لغوي وثقافي', desc: 'علماء يتقنون الإنجليزية والفرنسية لمخاطبة الطلاب في سياقهم.' },
      ],
      vettingTag: 'اختيار هيئة التدريس',
      vettingTitle: 'أربع مراحل للاعتماد',
      vettingSubtitle: 'لا ينضم إلى مجلس التدريس إلا من اجتاز كافة اختبارات الكفاءة.',
      vettingSteps: [
        { title: 'فحص الشهادات', desc: 'التحقق من شهادة الأزهر والإجازات.' },
        { title: 'الاختبار العلمي', desc: 'مقابلة دقيقة في التلاوة والمتون.' },
        { title: 'الكفاءة التربوية', desc: 'تقييم أسلوب الشرح والتواصل الفردي.' },
        { title: 'المتابعة المستمرة', desc: 'تقييم دوري لجودة الحصص والتقدم.' },
      ],
      quoteText: 'إن هذا العلم دين فانظروا عمن تأخذون دينكم',
      quoteAuthor: 'الإمام محمد بن سيرين',
      ctaTag: 'بدء التسجيل والتلقي',
      ctaTitle: 'ابدأ مسارك الدراسي اليوم',
      ctaDesc: 'احجز جلسة تقييم مجانية بالكامل للوقوف على مستواك الحالي ووضع خطتك الدراسية المخصصة مع أحد علمائنا المعتمدين.',
      ctaPrimary: 'حجز تقييم مجاني',
      ctaSecondary: 'البرامج الدراسية',
    },
    en: {
      heroTag: 'LEGACY & SCHOLARLY AUTHORITY',
      heroTitle: 'Our Heritage & Mission',
      heroSubtitle: 'A specialized academic institution dedicated to teaching the Quran, classical Arabic, and Islamic sciences under connected chains (Isnad) with Al-Azhar graduates.',
      heroVerse: '«وقل رب زدني علما»',
      heroVerseSource: 'Surah Ta-Ha: 114',
      philosophyTitle: 'Philosophy of Isnad',
      philosophySubtitle: 'Classical Authority, Modern Access',
      philosophyText: 'We unite direct oral transmission from certified scholars with structured academic tracking for learners worldwide.',
      philosophyFooter: 'AL-AZHAR SCHOLARLY TRADITION',
      storyTag: 'OUR STORY',
      storyTitle: 'Reviving Direct Oral Transmission',
      storyText1: 'Founded to bridge authentic Islamic scholarship and the daily realities of global Muslim learners, our academy delivers live 1-on-1 instruction with vetted Al-Azhar graduates.',
      storyText2: 'Every session combines precision in Tajweed, systematic progression through classical texts, and fluent bilingual guidance in English, French, and Arabic.',
      missionTag: 'OUR MISSION',
      missionTitle: 'Cultivating Grounded Seekers',
      missionIntro: 'We empower students of every age to recite the Quran with precision and master foundational Arabic and Shariah sciences through structured progression.',
      missionPoints: [
        { title: 'Connected Isnad', desc: 'Direct oral reception from scholars holding verified chains of transmission.' },
        { title: 'Structured Curriculums', desc: 'Step-by-step mastery through recognized classical manuals and commentaries.' },
        { title: 'Bilingual Fluency', desc: 'Clear academic instruction in English, French, and Arabic tailored to your context.' },
      ],
      pillarsTag: 'OUR FOUR PILLARS',
      pillarsTitle: 'Pillars of Academic Excellence',
      pillarsSubtitle: 'Four enduring principles that govern every class and safeguard educational quality.',
      pillars: [
        { title: 'Text-Grounded Authenticity', desc: 'Every curriculum rests on accredited classical primers in Quran, Arabic, and Fiqh.' },
        { title: 'Private 1-on-1 Mentorship', desc: 'Undivided scholarly attention with immediate correction of recitation and syntax.' },
        { title: 'Rigorous Faculty Vetting', desc: 'Only scholars passing our four-stage academic and pedagogical audit teach here.' },
        { title: 'Cultural & Linguistic Fluency', desc: 'Al-Azhar educators fluent in English and French guide students seamlessly.' },
      ],
      vettingTag: 'FACULTY SELECTION',
      vettingTitle: 'Four-Stage Vetting Process',
      vettingSubtitle: 'Every scholar undergoes rigorous verification before meeting a single student.',
      vettingSteps: [
        { title: 'Credential Audit', desc: 'Verification of Azhar degrees and Ijazat.' },
        { title: 'Scholarly Exam', desc: 'Oral testing in Tajweed and core texts.' },
        { title: 'Pedagogy Trial', desc: 'Live demo for clarity and student care.' },
        { title: 'Ongoing Review', desc: 'Regular quality audits and progress checks.' },
      ],
      quoteText: 'This knowledge is religion, so examine carefully from whom you take your religion.',
      quoteAuthor: 'Imam Muhammad ibn Sirin',
      ctaTag: 'START REGISTRATION',
      ctaTitle: 'Begin Your Study Path',
      ctaDesc: 'Schedule a complimentary live Zoom assessment to evaluate your current level and design your tailored scholarly roadmap.',
      ctaPrimary: 'Free Trial',
      ctaSecondary: 'Programs',
    },
    fr: {
      heroTag: 'HÉRITAGE & AUTORITÉ ACADÉMIQUE',
      heroTitle: 'Notre Mission Académique',
      heroSubtitle: 'Une institution dédiée à l\'enseignement du Coran, de l\'arabe classique et des sciences islamiques sous Isnad avec des diplômés d\'Al-Azhar.',
      heroVerse: '«وقل رب زدني علما»',
      heroVerseSource: 'Sourate Ta-Ha : 114',
      philosophyTitle: 'Philosophie de l\'Isnad',
      philosophySubtitle: 'Authenticité et Accessibilité',
      philosophyText: 'Nous unissons la transmission orale certifiée au suivi académique structuré pour les étudiants du monde entier.',
      philosophyFooter: 'TRADITION D\'AL-AZHAR',
      storyTag: 'NOTRE HISTOIRE',
      storyTitle: 'Raviver la Transmission Orale',
      storyText1: 'Fondée pour relier le savoir islamique authentique aux réalités des étudiants francophones et anglophones, notre académie propose des cours particuliers avec des diplômés d\'Al-Azhar.',
      storyText2: 'Chaque séance allie précision du Tajwid, progression dans les textes classiques et pédagogie bilingue adaptée.',
      missionTag: 'NOTRE MISSION',
      missionTitle: 'Former des Étudiants Solides',
      missionIntro: 'Nous accompagnons chaque élève dans la maîtrise de la récitation coranique, de la langue arabe et des sciences religieuses par étapes claires.',
      missionPoints: [
        { title: 'Chaîne Certifiée (Isnad)', desc: 'Réception orale directe auprès de savants titulaires d\'Ijazat reconnues.' },
        { title: 'Programmes Structurés', desc: 'Progression méthodique à travers les traités classiques de référence.' },
        { title: 'Clarté Bilingue', desc: 'Explications fluides en français, anglais et arabe selon votre niveau.' },
      ],
      pillarsTag: 'NOS QUATRE PILIERS',
      pillarsTitle: 'Piliers d\'Excellence',
      pillarsSubtitle: 'Quatre principes académiques qui garantissent la rigueur de chaque cours.',
      pillars: [
        { title: 'Authenticité des Textes', desc: 'Des cursus fondés sur les manuels classiques reconnus en Coran, arabe et Fiqh.' },
        { title: 'Suivi Individuel 1-à-1', desc: 'Attention complète du professeur avec correction immédiate de la lecture.' },
        { title: 'Sélection Rigoureuse', desc: 'Seuls les savants validant nos quatre étapes d\'évaluation enseignent.' },
        { title: 'Maîtrise Francophone', desc: 'Des enseignants d\'Al-Azhar francophones proches de votre contexte.' },
      ],
      vettingTag: 'SÉLECTION DES SAVANTS',
      vettingTitle: 'Quatre Étapes de Validation',
      vettingSubtitle: 'Chaque enseignant passe un audit complet avant d\'enseigner.',
      vettingSteps: [
        { title: 'Diplômes', desc: 'Contrôle des licences et Ijazat.' },
        { title: 'Examen Oral', desc: 'Épreuve de Tajwid et textes classiques.' },
        { title: 'Pédagogie', desc: 'Séance test de clarté et bienveillance.' },
        { title: 'Suivi Qualité', desc: 'Évaluation continue des cours.' },
      ],
      quoteText: 'Cette science est une religion, regardez donc de qui vous prenez votre religion.',
      quoteAuthor: 'Imam Muhammad ibn Sirin',
      ctaTag: 'INSCRIPTION',
      ctaTitle: 'Démarrez Votre Cursus',
      ctaDesc: 'Planifiez une évaluation gratuite sur Zoom pour déterminer votre niveau et construire votre programme sur mesure.',
      ctaPrimary: 'Essai Gratuit',
      ctaSecondary: 'Programmes',
    },
  };

  const d = defaults[locale as keyof typeof defaults] || defaults.en;

  return (
    <article className="relative min-h-screen bg-ivory text-ink overflow-x-clip">
      {/* ── SECTION 1: HERO HEADER (FULL-SCREEN DARK WITH PARALLAX PHOTOGRAPHY & MOTION) ── */}
      <section className="relative min-h-screen bg-[#091521] flex flex-col justify-center pt-32 pb-20 overflow-hidden">
        <ParallaxBackground src="/images/about-us-bg.webp" className="md:bg-[length:100%_100%]" />

        <div className="absolute inset-0 bg-gradient-to-b from-midnight/75 via-midnight/60 to-[#091521]/90 pointer-events-none z-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:120px_120px] opacity-[0.04] filter invert pointer-events-none z-0" aria-hidden="true" />
        <MotionLoop className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[300px] rounded-full bg-[#D4A843]/[0.09] blur-[120px] animate-soft-pulse pointer-events-none z-0" aria-hidden="true" />

        <motion.div
          className="pf-wrap relative z-10 text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={fadeInUp} className={`inline-block pf-type-micro uppercase tracking-[0.22em] text-[#D4A843] font-bold mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {d.heroTag}
          </motion.span>

          <motion.h1 variants={fadeInUp} className={`pf-type-h1 text-parchment max-w-4xl mx-auto mb-6 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {d.heroTitle}
          </motion.h1>

          <motion.p variants={fadeInUp} className={`text-[15px] md:text-[16px] leading-relaxed max-w-2xl mx-auto text-parchment/90 mb-10 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {getVal('about_hero_subtitle', d.heroSubtitle)}
          </motion.p>

          <motion.div variants={scaleIn} className="inline-block mt-2 pt-6 border-t border-gold-muted/35">
            <span dir="rtl" className="block font-amiri pf-type-h2 text-[#D4A843] select-none">
              {getVal('about_hero_verse', d.heroVerse)}
            </span>
            <span className={`block pf-type-caption uppercase tracking-wider text-parchment/85 mt-2 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {getVal('about_hero_verse_source', d.heroVerseSource)}
            </span>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-[2.5px] overflow-hidden pointer-events-none" aria-hidden="true">
          <MotionLoop className="w-full h-full bg-gradient-to-r from-transparent via-gold-hi/55 via-white/80 via-parchment/65 via-gold-hi/55 to-transparent bg-[length:200%_100%] animate-gold-shimmer" />
        </div>
      </section>

      {/* ── SECTION 2: OUR STORY & PHILOSOPHY (LIGHT — stray line above Basmalah removed + motion restored) ── */}
      <section className="bg-[#FDFAF3] py-16 lg:py-20 relative z-10 border-b border-gold-muted/15">
        <div className="pf-wrap relative z-10">
          <motion.div
            className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12 items-start"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {/* Calligraphic Philosophy Card */}
            <motion.div
              variants={isRtl ? slideInRight : slideInLeft}
              className="xl:col-span-6 bg-[#091521] border border-gold-hi/35 hover:border-gold-hi/60 rounded-[2rem] p-6 lg:p-8 shadow-2xl relative overflow-hidden transition-all duration-500 hover:-translate-y-1 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
              <MotionLoop className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-[#D4A843]/10 blur-[60px] animate-soft-pulse pointer-events-none" aria-hidden="true" />
              <div className="relative z-10">
                <div dir="rtl" className="text-[#D4A843]/90 pf-type-body font-amiri mb-3 text-center select-none transition-transform duration-500 group-hover:scale-[1.02]">
                  بسم الله الرحمن الرحيم
                </div>

                <div dir="rtl" className="text-[#D4A843] pf-type-h2 font-amiri mb-6 text-center select-none transition-transform duration-500 group-hover:scale-[1.03]">
                  {getVal('about_hero_verse', d.heroVerse)}
                </div>

                <h2 className={`pf-type-h3 text-parchment font-bold mb-2 text-center transition-colors duration-300 group-hover:text-[#D4A843] ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {d.philosophyTitle}
                </h2>

                <p className={`pf-type-micro text-[#D4A843] tracking-wider uppercase mb-5 text-center font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {d.philosophySubtitle}
                </p>

                <p className={`pf-type-caption pf-measure text-parchment/90 text-start ${isRtl ? 'font-noto' : 'font-lora'}`}>
                  {d.philosophyText}
                </p>

                <div className="mt-7 pt-5 border-t border-gold-muted/25 flex items-center justify-between">
                  <span className={`pf-type-micro uppercase tracking-wider text-[#D4A843] font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {d.philosophyFooter}
                  </span>
                  <MotionLoop className="w-2 h-2 rounded-full bg-gold-hi animate-pulse" aria-hidden="true" />
                </div>
              </div>
            </motion.div>

            {/* OUR STORY: Editorial text */}
            <motion.div
              variants={isRtl ? slideInLeft : slideInRight}
              className="xl:col-span-6 flex flex-col justify-center text-start xl:pt-4"
            >
              <span className={`pf-type-micro font-bold text-[#7A5C12] uppercase tracking-[0.2em] mb-3 inline-block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {d.storyTag}
              </span>

              <h2 className={`pf-type-h2 text-midnight font-bold mb-6 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {d.storyTitle}
              </h2>

              <div className={`space-y-5 text-[#1C1C1E] pf-type-body pf-measure ${isRtl ? 'font-noto' : 'font-lora'}`}>
                <p>{d.storyText1}</p>
                <p className="border-s-2 border-gold ps-6 italic text-[#3A332A]">
                  {d.storyText2}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 3: OUR MISSION (GLASS CARDS + MOTION) ── */}
      <section className="bg-[#091521] py-16 lg:py-20 relative z-10 border-b border-gold-muted/15 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#091521] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:80px_80px] opacity-[0.06] filter invert pointer-events-none" aria-hidden="true" />
        <MotionLoop className="absolute top-1/2 right-1/4 w-[400px] h-[280px] rounded-full bg-[#D4A843]/[0.12] blur-[110px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

        <div className="pf-wrap relative z-10">
          <motion.div
            className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12 items-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.div variants={fadeInUp} className="xl:col-span-6 text-start">
              <span className={`pf-type-micro font-bold text-[#D4A843] uppercase tracking-[0.2em] mb-3 inline-block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {d.missionTag}
              </span>

              <h2 className={`pf-type-h2 text-parchment font-bold mb-6 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {d.missionTitle}
              </h2>

              <p className={`pf-type-body pf-measure text-parchment/90 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {d.missionIntro}
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} className="xl:col-span-6 space-y-4 text-start">
              {d.missionPoints.map((pt, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="glass-dark-card border border-gold-hi/30 rounded-2xl p-5 shadow-md hover:shadow-xl hover:border-gold-hi/65 hover:-translate-y-1 transition-all duration-300"
                >
                  <h3 className={`pf-type-h3 text-[#D4A843] font-bold mb-1.5 flex items-center gap-2.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    <span className="w-2 h-2 bg-[#D4A843] rounded-full shrink-0" aria-hidden="true" />
                    {pt.title}
                  </h3>
                  <p className={`pf-type-caption pf-measure text-parchment/90 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                    {pt.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: FOUR PILLARS (MOTION RESTORED) ── */}
      <section className="bg-[#FDFAF3] py-16 lg:py-20 relative z-10 border-b border-gold-muted/15">
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.035] pointer-events-none" aria-hidden="true" />

        <div className="pf-wrap relative z-10 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.span variants={fadeInUp} className={`pf-type-micro font-bold text-[#7A5C12] uppercase tracking-[0.2em] mb-3 inline-block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {d.pillarsTag}
            </motion.span>
            <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-midnight font-bold mb-4 max-w-2xl mx-auto ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {d.pillarsTitle}
            </motion.h2>
            <motion.p variants={fadeInUp} className={`pf-type-body pf-measure mx-auto text-[#3A332A] mb-12 ${isRtl ? 'font-noto' : 'font-lora'}`}>
              {d.pillarsSubtitle}
            </motion.p>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8 text-start">
              {[BookOpen, Award, ShieldCheck, Languages].map((IconComponent, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white border border-gold-muted/20 rounded-2xl p-5 hover:border-gold/55 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col gap-2.5 items-start"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gold-muted/10 rounded-xl border border-gold/25 text-[#7A5C12] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className={`pf-type-h3 text-midnight font-bold group-hover:text-[#7A5C12] transition-colors ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                      {d.pillars[idx].title}
                    </h3>
                  </div>
                  <p className={`pf-type-caption pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                    {d.pillars[idx].desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 5: VETTING ROADMAP (GLASS + MOTION) ── */}
      <section className="bg-[#091521] py-16 lg:py-20 relative z-10 border-b border-gold-muted/15 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#091521] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:80px_80px] opacity-[0.06] filter invert pointer-events-none" aria-hidden="true" />
        <MotionLoop className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[280px] rounded-full bg-[#3A68B8]/[0.16] blur-[120px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

        <div className="pf-wrap relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <div className="text-center mb-12">
              <motion.span variants={fadeInUp} className={`pf-type-micro font-bold text-[#D4A843] uppercase tracking-[0.2em] mb-3 inline-block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {d.vettingTag}
              </motion.span>
              <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-parchment font-bold mb-4 max-w-2xl mx-auto ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {d.vettingTitle}
              </motion.h2>
              <motion.p variants={fadeInUp} className={`pf-type-body pf-measure mx-auto text-parchment/90 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {d.vettingSubtitle}
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {d.vettingSteps.map((step, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="glass-dark-card border border-gold-hi/30 rounded-2xl p-5 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group hover:border-gold-hi/65"
                >
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="pf-type-h2 font-bold font-cormorant text-[#D4A843]">
                        0{idx + 1}
                      </span>
                      <CheckCircle2 className="w-5 h-5 text-[#D4A843] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                    </div>

                    <h3 className={`pf-type-h3 text-parchment font-bold mb-2 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                      {step.title}
                    </h3>

                    <p className={`pf-type-caption text-parchment/90 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-gold-muted/20 text-start">
                    <span className={`pf-type-micro uppercase tracking-wider text-[#D4A843] font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {isRtl ? `المرحلة 0${idx + 1}` : `PHASE 0${idx + 1}`}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 6: SCHOLARLY QUOTE (SCALE-IN MOTION) ── */}
      <section className="bg-[#F2ECD8] py-16 relative z-10 border-b border-gold-muted/15 text-center overflow-hidden">
        <motion.div
          className="pf-wrap relative z-10"
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <Quote className="w-8 h-8 text-[#7A5C12] mx-auto mb-4" aria-hidden="true" />
          <blockquote className="pf-type-lead pf-measure font-amiri text-midnight mx-auto mb-4 font-semibold">
            {d.quoteText}
          </blockquote>
          <p className={`pf-type-caption uppercase tracking-wider text-[#4A4035] font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {d.quoteAuthor}
          </p>
        </motion.div>
      </section>

      {/* ── SECTION 7: FINAL CTA (GLASS + MOTION) ── */}
      <section className="bg-[#FDFAF3] py-16 lg:py-20 relative z-10 text-center">
        <div className="pf-wrap">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="bg-[#091521]/90 backdrop-blur-xl border border-gold-hi/35 rounded-[2rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#162742]/80 via-[#22314b]/85 to-[#122038]/90 pointer-events-none" aria-hidden="true" />
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted via-gold-hi to-gold-muted opacity-85" aria-hidden="true" />
            <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:90px_90px] opacity-[0.04] filter invert pointer-events-none" aria-hidden="true" />
            <MotionLoop className="absolute -top-20 left-1/3 w-72 h-72 rounded-full bg-[#D4A843]/12 blur-[90px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

            <div className="relative z-10">
              <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {d.ctaTag}
              </span>

              <h2 className={`pf-type-h2 text-parchment font-bold mb-4 max-w-2xl mx-auto ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {d.ctaTitle}
              </h2>

              <p className={`pf-type-caption pf-measure mx-auto text-parchment/90 mb-8 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {d.ctaDesc}
              </p>

              <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                <Link
                  href={localePath(locale, '/book')}
                  className="btn-gold pf-control whitespace-nowrap rounded-full font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] w-full sm:w-auto group"
                >
                  <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0" />
                  <span>{d.ctaPrimary}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 text-[#091521] shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-[#091521] shrink-0" aria-hidden="true" />
                  )}
                </Link>

                <Link
                  href={localePath(locale, '/programs')}
                  className="pf-control whitespace-nowrap rounded-full border border-gold-hi/55 bg-white/[0.06] backdrop-blur-md text-[#D4A843] hover:bg-gold-hi/15 hover:border-gold-hi font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] w-full sm:w-auto group"
                >
                  <BookOpen className="w-4 h-4 text-[#D4A843] shrink-0" aria-hidden="true" />
                  <span>{d.ctaSecondary}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 text-[#D4A843] shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-[#D4A843] shrink-0" aria-hidden="true" />
                  )}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </article>
  );
}
