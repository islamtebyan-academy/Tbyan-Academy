'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import {
  Check,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Calendar,
  RotateCcw,
  HelpCircle,
} from 'lucide-react';
import { CalendarCheckSvg } from '@/components/ui/AcademyIcons';
import ParallaxBackground from '@/components/ui/ParallaxBackground';
import { localePath } from '@/lib/seo';
import { PACKAGE_TO_FREQUENCY, calculatePackageDisplay } from '@/lib/pricing';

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
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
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

interface PricingClientProps {
  settings: Record<string, Record<string, string> | undefined>;
  locale: string;
}

export default function PricingClient({ settings, locale }: PricingClientProps) {
  const isRtl = locale === 'ar';

  const [classDuration, setClassDuration] = useState<'30' | '45' | '60'>('30');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const getSetting = (key: string) => {
    return settings[key]?.[locale] || settings[key]?.['ar'] || settings[key]?.['en'];
  };

  const getSettingText = (key: string, fallback: string) => {
    const val = settings[key]?.[locale];
    return val && val.trim() !== '' ? val : fallback;
  };

  const content = {
    ar: {
      hero: {
        tag: 'رسوم شفافة وقيمة عادلة',
        title: 'الاشتراكات والخطط',
        subtitle: 'دروس فردية 1-على-1 في القرآن الكريم والتجويد والعربية الفصحى والعلوم الشرعية دون التزامات طويلة.',
        entryPrice: '$16 / شهرياً',
        entryDetail: 'بدءاً من $4 للحصة (30 د) · $5.50 (45 د) · $7 (60 د)',
        freeBadge: 'أول جلسة تقييم مجانية 100%',
        ctaBtn: 'احجز تقييمك المجاني',
        legacyNote: 'ملاحظة: باقات $10 القديمة مخصصة للطلاب المسجلين حالياً فقط خلال فترة انتقالية (60–90 يوماً).',
      },
      plansHeading: 'باقات العضوية الأكاديمية',
      billing: {
        monthly: 'دفع شهري',
        quarterly: 'ربع سنوي',
        perMonth: 'شهريا',
        equivalent: 'ما يعادل',
        save: 'وفر',
        cycle: 'ربع سنوي',
      },
      packages: [
        {
          id: 'starter' as const,
          name: 'الاشتراك الأساسي',
          desc: 'دراسة منتظمة ومتابعة أسبوعية مباشرة.',
          frequency: 'حصة أسبوعيا',
          features: ['4 حصص خاصة شهريا', 'معلم أزهري مجاز', 'تعديل مرن للمواعيد', 'تنسيق كامل للأوقات'],
        },
        {
          id: 'optimal' as const,
          name: 'الاشتراك القياسي',
          desc: 'وتيرة مثالية للحفظ والنحو والفقه.',
          frequency: 'حصتان أسبوعيا',
          features: ['8 حصص خاصة شهريا', 'معلم أزهري مجاز', 'تعديل مرن للمواعيد', 'أولوية اختيار الأوقات'],
          featured: true,
        },
        {
          id: 'intensive' as const,
          name: 'الاشتراك المكثف',
          desc: 'لتسريع الحفظ والإعداد للإجازة بالسند.',
          frequency: '3 حصص أسبوعيا',
          features: ['12 حصة خاصة شهريا', 'معلم أزهري مجاز', 'تقارير متابعة شهرية', 'أولوية قصوى للجدولة'],
        },
      ],
      custom: {
        title: 'باقات عائلية وجدولة مخصصة',
        desc: 'نقدم خصما عائليا دائما بنسبة 10% عند تسجيل فردين أو أكثر من نفس العائلة مع مرونة كاملة في مدة الحصص وأوقاتها.',
        btn: 'طلب عرض مخصص',
      },
      policies: {
        tag: 'حماية حقوق الطالب',
        title: 'سياسات الضمان الأكاديمي',
        subtitle: 'نضمن حقوق الطالب بالكامل لنوفر بيئة تعليمية آمنة ومريحة تركز على التحصيل.',
        items: [
          { title: 'الإيقاف المؤقت', desc: 'علق اشتراكك حتى 30 يوما سنويا دون فقدان جدولك.' },
          { title: 'إعادة الجدولة', desc: 'أعد جدولة أي حصة مجانا قبل موعدها ب 24 ساعة.' },
          { title: 'ضمان الرضا', desc: 'حصة تقييم مجانية واسترداد كامل أول شهر.' },
        ],
      },
      faq: {
        title: 'الأسئلة الشائعة',
        subtitle: 'إجابات واضحة ومباشرة عن كافة التساؤلات المالية والأكاديمية المتعلقة بالتسجيل.',
        items: [
          {
            q: 'كيف يتم دفع الرسوم وهل يوجد سداد داخل الموقع؟',
            a: 'لا يوجد دفع إلكتروني داخل الموقع؛ جلستك التقييمية الأولى مجانية تماماً. وبعد التقييم، يتم ترتيب سداد الاشتراك مباشرة خارج الموقع مع المنسق بوسائل الدفع الدولية المناسبة لبلدك.',
          },
          {
            q: 'تغيير أو إلغاء الباقة؟',
            a: 'نعم، يمكنك ترقية باقتك أو تعديلها أو إلغاء الاشتراك في أي وقت دون شروط جزائية، ويبدأ التعديل من دورة الفوترة التالية.',
          },
          {
            q: 'اعتذار المعلم عن الحصة؟',
            a: 'في الحالات النادرة التي يعتذر فيها المعلم، يتم تعويض الطالب بالكامل بحصة بديلة في الموعد المناسب له.',
          },
          {
            q: 'خصومات الإخوة والعائلة؟',
            a: 'نعم، نقدم خصما دائما بنسبة 10% للفرد الثاني وأي فرد إضافي مسجل من نفس العائلة.',
          },
          {
            q: 'تعويض الحصص الفائتة؟',
            a: 'عند الإشعار قبل موعد الحصة ب 24 ساعة على الأقل يتم جدولة حصة تعويضية مجانية بالكامل.',
          },
        ],
      },
      cta: {
        tag: 'ابدأ الآن',
        title: 'احجز تقييمك المجاني اليوم',
        subtitle: 'ابدأ بلقاء تقييمي مجاني لتحديد مستواك الأكاديمي واختيار الباقة المناسبة ووضع خطتك الدراسية.',
        btn: 'تقييم مجاني',
        btnCourses: 'البرامج',
      },
    },
    en: {
      hero: {
        tag: 'TRANSPARENT FEES & VALUE',
        title: 'Academic Memberships',
        subtitle: 'Live 1-on-1 Quran & Tajweed, Classical Arabic, and Islamic Studies with Al-Azhar scholars — zero long-term contracts.',
        entryPrice: '$16 / month',
        entryDetail: 'From $4 per 30-min class · $5.50 (45 min) · $7 (60 min)',
        freeBadge: 'First 1-on-1 Assessment Free',
        ctaBtn: 'Book Free Assessment',
        legacyNote: 'Note: The retired $10 plan remains active exclusively for existing students during a 60–90 day transition.',
      },
      plansHeading: 'Choose Your Study Pace',
      billing: {
        monthly: 'Monthly',
        quarterly: 'Quarterly',
        perMonth: 'month',
        equivalent: 'equiv.',
        save: 'Save',
        cycle: 'quarter',
      },
      packages: [
        {
          id: 'starter' as const,
          name: 'Starter Plan',
          desc: 'Consistent weekly lessons with direct feedback.',
          frequency: '1 session / week',
          features: ['4 private sessions / month', 'Certified Azhari scholar', 'Flexible reschedule policy', 'Full coordinator support'],
        },
        {
          id: 'optimal' as const,
          name: 'Optimal Plan',
          desc: 'Ideal pace for Quran, Arabic, and Fiqh.',
          frequency: '2 sessions / week',
          features: ['8 private sessions / month', 'Certified Azhari scholar', 'Flexible reschedule policy', 'Priority schedule selection'],
          featured: true,
        },
        {
          id: 'intensive' as const,
          name: 'Intensive Plan',
          desc: 'Accelerated study for Hifz and Ijaza tracks.',
          frequency: '3 sessions / week',
          features: ['12 private sessions / month', 'Certified Azhari scholar', 'Monthly progress reports', 'Priority schedule selection'],
        },
      ],
      custom: {
        title: 'Family & Custom Plans',
        desc: 'We offer a permanent 10% family discount for two or more relatives, plus custom lesson lengths and weekly schedules tailored to your household.',
        btn: 'Custom Quote',
      },
      policies: {
        tag: 'GUARANTEED RIGHTS',
        title: 'Protection & Guarantees',
        subtitle: 'We protect student rights fully to provide a secure and focused learning environment.',
        items: [
          { title: 'Flexible Freeze', desc: 'Pause up to 30 days yearly while keeping your scholar.' },
          { title: 'Makeup Classes', desc: 'Reschedule free with 24 hours advance notice.' },
          { title: 'Satisfaction Refund', desc: 'Free first trial plus a full first-month guarantee.' },
        ],
      },
      faq: {
        title: 'Frequently Asked Questions',
        subtitle: 'Clear, direct answers to standard billing and academic questions.',
        items: [
          {
            q: 'How does payment work after the free assessment?',
            a: 'There is no checkout or card collection on this site, and your first 1-on-1 diagnostic session is completely free. Once you choose your monthly plan after the assessment, your coordinator arranges payment off-site using the international payment method that suits you.',
          },
          {
            q: 'Cancel or change plan?',
            a: 'Yes, absolutely. You can upgrade, downgrade, or cancel your membership at any time with no penalties, effective on the next billing cycle.',
          },
          {
            q: 'If a teacher cancels?',
            a: 'In the rare event a teacher cancels, you receive full credit and a makeup session scheduled at your convenience.',
          },
          {
            q: 'Family discounts?',
            a: 'Yes. We offer a permanent 10% discount for siblings or additional family members enrolled on the platform.',
          },
          {
            q: 'Makeup class policy?',
            a: 'Notify us at least 24 hours before class and your session is preserved and rescheduled free of charge.',
          },
        ],
      },
      cta: {
        tag: 'GET STARTED',
        title: 'Book Your Free Assessment',
        subtitle: 'Start with a complimentary Zoom assessment to map your level, choose your package, and set your study plan.',
        btn: 'Free Trial',
        btnCourses: 'Programs',
      },
    },
    fr: {
      hero: {
        tag: 'FRAIS TRANSPARENTS',
        title: 'Abonnements Académiques',
        subtitle: 'Cours particuliers 1-à-1 de Coran & Tajwid, arabe classique et sciences islamiques avec des diplômés d\'Al-Azhar.',
        entryPrice: '16 $ / mois',
        entryDetail: 'À partir de 4 $/séance (30 min) · 5,50 $ (45 min) · 7 $ (60 min)',
        freeBadge: '1re évaluation diagnostique gratuite',
        ctaBtn: 'Réserver mon essai gratuit',
        legacyNote: 'Note : L\'ancien tarif à 10 $ est réservé uniquement aux élèves actuels pendant une transition de 60 à 90 jours.',
      },
      plansHeading: 'Choisissez Votre Rythme',
      billing: {
        monthly: 'Mensuel',
        quarterly: 'Trimestriel',
        perMonth: 'mois',
        equivalent: 'équiv.',
        save: 'Économisez',
        cycle: 'trimestre',
      },
      packages: [
        {
          id: 'starter' as const,
          name: 'Plan Bases',
          desc: 'Un suivi hebdomadaire régulier et direct.',
          frequency: '1 séance / semaine',
          features: ['4 séances privées / mois', 'Tuteur diplômé d\'Al-Azhar', 'Report flexible 24h', 'Soutien du coordinateur'],
        },
        {
          id: 'optimal' as const,
          name: 'Plan Optimal',
          desc: 'Rythme idéal pour Coran, arabe et Fiqh.',
          frequency: '2 séances / semaine',
          features: ['8 séances privées / mois', 'Tuteur diplômé d\'Al-Azhar', 'Report flexible 24h', 'Priorité des horaires'],
          featured: true,
        },
        {
          id: 'intensive' as const,
          name: 'Plan Intensif',
          desc: 'Étude accélérée pour Hifz et Ijaza.',
          frequency: '3 séances / semaine',
          features: ['12 séances privées / mois', 'Tuteur diplômé d\'Al-Azhar', 'Rapports mensuels', 'Priorité des horaires'],
        },
      ],
      custom: {
        title: 'Horaire ou Plan Familial ?',
        desc: 'Profitez de 10% de réduction permanente dès le deuxième membre inscrit de la même famille et d\'horaires personnalisés.',
        btn: 'Demander un Devis',
      },
      policies: {
        tag: 'DROITS GARANTIS',
        title: 'Garanties Académiques',
        subtitle: 'Nous protégeons pleinement les droits des étudiants pour un apprentissage serein.',
        items: [
          { title: 'Gel Flexible', desc: 'Suspendez jusqu\'à 30 jours par an sans perte.' },
          { title: 'Rattrapage 24h', desc: 'Reportez gratuitement 24h à l\'avance.' },
          { title: 'Garantie Satisfait', desc: 'Essai gratuit et remboursement garanti.' },
        ],
      },
      faq: {
        title: 'Questions Fréquentes',
        subtitle: 'Des réponses claires et précises à vos questions financières et académiques.',
        items: [
          {
            q: 'Comment s’effectue le règlement après l’essai ?',
            a: 'Il n’y a aucun paiement sur ce site et votre première séance diagnostique est entièrement gratuite. Après l’évaluation, votre coordinateur convient avec vous hors site du moyen de paiement international le plus adapté.',
          },
          {
            q: 'Modifier ou annuler ?',
            a: 'Oui, vous pouvez ajuster ou résilier votre formule à tout moment sans frais pour le cycle suivant.',
          },
          {
            q: 'Si le professeur annule ?',
            a: 'Le cours est intégralement crédité et reprogrammé selon vos disponibilités.',
          },
          {
            q: 'Réduction familiale ?',
            a: 'Oui, nous offrons 10% de réduction permanente pour tout membre supplémentaire de la même famille.',
          },
          {
            q: 'Politique de rattrapage ?',
            a: 'Tout cours annulé au moins 24 heures à l\'avance est conservé et reporté gratuitement.',
          },
        ],
      },
      cta: {
        tag: 'COMMENCER',
        title: 'Réservez Votre Évaluation',
        subtitle: 'Démarrez par un entretien Zoom gratuit pour évaluer votre niveau et planifier votre programme.',
        btn: 'Essai Gratuit',
        btnCourses: 'Programmes',
      },
    },
  };

  const activeContent = content[locale as keyof typeof content] || content.en;

  const packages = activeContent.packages.map((p, i) => ({
    ...p,
    name: getSettingText(`pricing_plan${i + 1}_name`, p.name),
  }));

  const getPackagePrice = (pkgId: 'starter' | 'optimal' | 'intensive') => {
    const priceKey = `pricing_${pkgId === 'starter' ? 'plan1' : pkgId === 'optimal' ? 'plan2' : 'plan3'}_price_${classDuration}`;
    return calculatePackageDisplay({
      duration: classDuration,
      pkgId,
      billingCycle,
      overrideMonthlySetting: getSetting(priceKey),
      equivalentLabel: activeContent.billing.equivalent,
      perMonthLabel: activeContent.billing.perMonth,
      saveLabel: activeContent.billing.save,
    });
  };

  return (
    <article className="relative min-h-screen bg-ivory text-ink overflow-x-clip">
      {/* ── SECTION 1: FIRST-SCREEN PRICING HERO (PRICE + FREE ASSESSMENT + CTA ABOVE FOLD AT 390px) ── */}
      <section className="relative bg-[#091521] flex flex-col justify-center pt-24 pb-8 sm:pt-28 sm:pb-12 overflow-hidden">
        <ParallaxBackground src="/images/about-us-bg.webp" className="md:bg-[length:100%_100%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/88 via-midnight/76 to-[#091521]/96 pointer-events-none z-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:120px_120px] opacity-[0.04] filter invert pointer-events-none z-0" aria-hidden="true" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[280px] rounded-full bg-[#D4A843]/[0.09] blur-[120px] animate-soft-pulse pointer-events-none z-0" aria-hidden="true" />

        <motion.div
          className="pf-wrap relative z-10 text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={fadeInUp} className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-2 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.hero.tag}
          </motion.span>
          <motion.h1 variants={fadeInUp} className={`pf-type-h1 text-parchment max-w-3xl mx-auto mb-2.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {activeContent.hero.title}
          </motion.h1>
          <motion.p variants={fadeInUp} className={`text-[13.5px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto text-parchment/90 mb-5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.hero.subtitle}
          </motion.p>

          {/* Compact First-Screen Entry Summary Card */}
          <motion.div
            variants={fadeInUp}
            className="max-w-3xl mx-auto glass-dark-card border border-[#D4A843]/40 rounded-2xl p-4 sm:p-5 text-start flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-2xl sm:text-[28px] font-bold font-cormorant lining-nums text-[#D4A843] leading-none`}>
                  {activeContent.hero.entryPrice}
                </span>
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#D4A843]/18 border border-[#D4A843]/40 text-[#FDFAF3] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  <CheckCircle2 size={12} className="text-[#D4A843] shrink-0" aria-hidden="true" />
                  <span>{activeContent.hero.freeBadge}</span>
                </span>
              </div>
              <p className={`text-[12.5px] sm:text-[13px] text-[#F2ECD8]/90 font-medium ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {activeContent.hero.entryDetail}
              </p>
            </div>

            <Link
              href={localePath(locale, '/book')}
              className={`btn-gold pf-control whitespace-nowrap rounded-full uppercase tracking-wider font-bold shrink-0 w-full sm:w-auto justify-center hover:scale-[1.02] active:scale-[0.98] transition-all ${isRtl ? 'font-cairo' : 'font-dm'}`}
            >
              <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0" />
              <span>{activeContent.hero.ctaBtn}</span>
            </Link>
          </motion.div>

          <motion.p variants={fadeInUp} className={`text-[11.5px] text-[#F2ECD8]/75 max-w-2xl mx-auto mt-3 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.hero.legacyNote}
          </motion.p>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-[2.5px] overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-gold-hi/55 via-white/80 via-parchment/65 via-gold-hi/55 to-transparent bg-[length:200%_100%] animate-gold-shimmer" />
        </div>
      </section>

      {/* ── SECTION 2: BILLING & DURATION SWITCHERS + CARDS GRID ── */}
      <section className="bg-ivory py-16 lg:py-20 relative z-10 border-b border-gold-muted/15">
        <div className="pf-wrap">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className={`pf-type-h2 text-midnight font-bold text-center mb-10 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}
          >
            {activeContent.plansHeading}
          </motion.h2>

          {/* Swaps & Toggles */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12 relative z-20"
          >
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className={`pf-type-micro uppercase tracking-wider text-[#4A4035] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {isRtl ? 'مدة الحصة الفردية' : locale === 'fr' ? 'Durée du cours' : 'Class Duration'}
              </span>
              <div className="bg-[#FDFAF3] border border-gold-muted/25 p-1 rounded-full flex flex-wrap justify-center gap-1 shadow-sm">
                {([
                  { value: '30', label: isRtl ? '30 دقيقة' : '30 Mins' },
                  { value: '45', label: isRtl ? '45 دقيقة' : '45 Mins' },
                  { value: '60', label: isRtl ? '60 دقيقة' : '60 Mins' },
                ] as const).map((dur) => (
                  <button
                    key={dur.value}
                    type="button"
                    onClick={() => setClassDuration(dur.value)}
                    className={`pf-control rounded-full transition-all duration-300 cursor-pointer ${
                      classDuration === dur.value
                        ? 'btn-gold shadow-sm font-bold'
                        : 'bg-transparent text-[#091521] hover:text-[#7A5C12]'
                    } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                  >
                    {dur.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-12 bg-gold-muted/20 self-end mb-1" aria-hidden="true" />

            <div className="flex flex-col items-center md:items-start gap-2">
              <span className={`pf-type-micro uppercase tracking-wider text-[#4A4035] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {isRtl ? 'خطة الفوترة' : locale === 'fr' ? 'Périodicité' : 'Billing Cycle'}
              </span>
              <div className="bg-[#FDFAF3] border border-gold-muted/25 p-1 rounded-full flex flex-wrap justify-center gap-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`pf-control rounded-full transition-all duration-300 cursor-pointer ${
                    billingCycle === 'monthly'
                      ? 'btn-gold shadow-sm font-bold'
                      : 'bg-transparent text-[#091521] hover:text-[#7A5C12]'
                  } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                >
                  {activeContent.billing.monthly}
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('quarterly')}
                  className={`pf-control rounded-full transition-all duration-300 cursor-pointer ${
                    billingCycle === 'quarterly'
                      ? 'btn-gold shadow-sm font-bold'
                      : 'bg-transparent text-[#091521] hover:text-[#7A5C12]'
                  } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                >
                  <span>{activeContent.billing.quarterly}</span>
                  <span className="bg-[#065F46] text-[#FFFFFF] pf-type-label font-bold px-2 py-0 rounded-full">
                    -10%
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Pricing Grid — preserved 3-column luxury architecture with motion */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16"
          >
            {packages.map((pkg) => {
              const pricing = getPackagePrice(pkg.id);
              return (
                <motion.div
                  key={pkg.id}
                  variants={fadeInUp}
                  className={`rounded-[1.75rem] p-5 lg:p-6 border flex flex-col justify-between relative overflow-hidden transition-all duration-500 group text-start ${
                    pkg.featured
                      ? 'bg-[#091521] border-gold-hi/40 shadow-2xl text-parchment hover:-translate-y-2'
                      : 'bg-white border-gold-muted/20 text-midnight hover:border-gold hover:-translate-y-2 hover:shadow-xl'
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
                  )}
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 left-0 right-0 h-[3.5px] z-20 ${
                      pkg.featured
                        ? 'bg-gradient-to-r from-gold via-gold-hi to-gold'
                        : 'bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20 opacity-80 group-hover:opacity-100'
                    }`}
                  />

                  {pkg.featured && (
                    <div className="absolute top-0 right-0 bg-[#D4A843] text-[#091521] pf-type-micro uppercase tracking-wider font-bold py-1 px-4 rounded-bl-xl z-20">
                      {isRtl ? 'موصى به' : locale === 'fr' ? 'Recommandé' : 'Recommended'}
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className={`absolute right-6 bottom-6 w-24 h-24 bg-[url('/logo-new.webp')] bg-contain bg-no-repeat transition-all duration-700 pointer-events-none z-0 ${
                      pkg.featured ? 'opacity-[0.04] filter invert brightness-200' : 'opacity-[0.05]'
                    }`}
                  />

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <h3 className={`pf-type-h3 font-bold mb-4 ${pkg.featured ? 'text-[#D4A843]' : 'text-[#7A5C12]'} ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {pkg.name}
                      </h3>

                      <div className="flex items-baseline gap-2 mb-2">
                        <span className={`pf-type-h1 font-bold font-cormorant ${pkg.featured ? 'text-parchment' : 'text-midnight'}`}>
                          {pricing.amount}
                        </span>
                        <span className={`pf-type-caption ${pkg.featured ? 'text-parchment' : 'text-[#4A4035]'} ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          / {billingCycle === 'monthly' ? activeContent.billing.perMonth : activeContent.billing.cycle}
                        </span>
                      </div>

                      <div className="min-h-6 mb-4">
                        {pricing.savings && (
                          <span className={`inline-block pf-type-micro px-3 py-1 rounded-full font-semibold ${pkg.featured ? 'bg-[#065F46] text-[#FFFFFF]' : 'bg-[#ECFDF5] text-[#065F46] border border-[#065F46]/25'} ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {pricing.savings}
                          </span>
                        )}
                      </div>

                      <div className={`pf-type-caption mb-4 pb-3.5 border-b border-gold-muted/20 ${pkg.featured ? 'text-parchment' : 'text-[#3A332A]'} ${isRtl ? 'font-noto' : 'font-lora'}`}>
                        <p className="font-bold mb-1">
                          {pkg.frequency} • {classDuration} {isRtl ? 'دقيقة' : locale === 'fr' ? 'min' : 'mins'}
                        </p>
                        <p className={pkg.featured ? 'text-[#D4A843]' : 'text-[#4A4035]'}>
                          {pricing.perSession}/{isRtl ? 'الحصة' : locale === 'fr' ? 'séance' : 'class'}
                        </p>
                      </div>

                      <p className={`pf-type-caption mb-4 ${pkg.featured ? 'text-parchment/90' : 'text-[#3A332A]'} ${isRtl ? 'font-noto' : 'font-lora'}`}>
                        {pkg.desc}
                      </p>

                      <ul className="space-y-2.5 mb-6">
                        {pkg.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2.5 pf-type-caption">
                            <Check size={15} className={`shrink-0 mt-0.5 ${pkg.featured ? 'text-[#D4A843]' : 'text-[#7A5C12]'}`} aria-hidden="true" />
                            <span className={pkg.featured ? 'text-parchment/95' : 'text-[#1C1C1E]'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={localePath(
                        locale,
                        `/book?plan=${pkg.id}&frequency=${PACKAGE_TO_FREQUENCY[pkg.id]}&duration=${classDuration}min&billing=${billingCycle}`,
                      )}
                      className={`w-full pf-control whitespace-nowrap rounded-full uppercase tracking-wider font-bold transition-all duration-300 hover:scale-[1.02] ${
                        pkg.featured
                          ? 'btn-gold shadow-md'
                          : 'border border-[#7A5C12] bg-white text-[#7A5C12] hover:bg-[#091521] hover:text-parchment hover:border-[#091521] shadow-sm'
                      } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                    >
                      {isRtl ? 'احجز حصة مجانية' : locale === 'fr' ? 'Essai Gratuit' : 'Book Free Trial'}
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Custom Plan request panel */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="bg-white border border-gold-muted/25 rounded-3xl p-6 lg:p-8 shadow-lg text-start flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" aria-hidden="true" />

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={20} className="text-[#7A5C12] shrink-0" aria-hidden="true" />
                <h3 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {activeContent.custom.title}
                </h3>
              </div>
              <p className={`pf-type-caption md:text-[15px] pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {activeContent.custom.desc}
              </p>
            </div>

            <Link
              href={localePath(locale, '/contact')}
              className={`btn-gold pf-control rounded-full uppercase tracking-wider font-bold shrink-0 w-full md:w-auto hover:scale-[1.03] transition-transform ${isRtl ? 'font-cairo' : 'font-dm'}`}
            >
              {activeContent.custom.btn}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 3: PROTECTION POLICIES ── */}
      <section className="bg-[#FDFAF3] py-16 lg:py-20 relative z-10 border-b border-gold-muted/15">
        <motion.div
          className="pf-wrap text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.span variants={fadeInUp} className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-3 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.policies.tag}
          </motion.span>
          <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-midnight font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {activeContent.policies.title}
          </motion.h2>
          <motion.p variants={fadeInUp} className={`pf-type-caption md:text-[15px] pf-measure mx-auto text-[#3A332A] mb-12 ${isRtl ? 'font-noto' : 'font-lora'}`}>
            {activeContent.policies.subtitle}
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 text-start">
            {activeContent.policies.items.map((policy, idx) => {
              const IconComponent = idx === 0 ? Calendar : idx === 1 ? RotateCcw : ShieldCheck;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-[#091521] border border-gold-hi/25 rounded-2xl p-5 lg:p-6 text-parchment shadow-xl relative overflow-hidden hover:border-gold-hi/60 hover:-translate-y-1.5 transition-all duration-300 group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
                  <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#D4A843]/10 blur-2xl pointer-events-none" aria-hidden="true" />
                  <div className="relative z-10">
                    <div className="p-2.5 bg-white/[0.06] backdrop-blur-md border border-gold-hi/30 text-[#D4A843] rounded-xl w-fit mb-4 transition-transform duration-300 group-hover:scale-110">
                      <IconComponent size={18} aria-hidden="true" />
                    </div>

                    <h3 className={`pf-type-h3 text-parchment font-bold mb-2 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                      {policy.title}
                    </h3>
                    <p className={`pf-type-caption text-parchment/90 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {policy.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ── SECTION 4: FAQ ACCORDION ── */}
      <section className="bg-ivory py-16 lg:py-20 relative z-10 border-b border-gold-muted/15 text-start">
        <div className="pf-wrap">
          <motion.div
            className="max-w-3xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <div className="text-center mb-12">
              <motion.span variants={fadeInUp} className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-3 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                FAQ
              </motion.span>
              <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-midnight font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {activeContent.faq.title}
              </motion.h2>
              <motion.p variants={fadeInUp} className={`pf-type-caption md:text-[15px] pf-measure mx-auto text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {activeContent.faq.subtitle}
              </motion.p>
            </div>

            <div className="space-y-3.5">
              {activeContent.faq.items.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    className="bg-white border border-gold-muted/20 rounded-2xl shadow-sm hover:border-gold/45 transition-all duration-300 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full pf-control justify-between text-start cursor-pointer bg-white text-midnight hover:text-[#7A5C12]"
                    >
                      <span className={`pf-type-label font-bold flex items-center gap-3 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        <HelpCircle size={16} className="text-[#7A5C12] shrink-0" aria-hidden="true" />
                        <span>{faq.q}</span>
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-[#7A5C12] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-5 border-t border-gold-muted/15 pt-4 bg-[#FDFAF3]">
                        <p className={`pf-type-caption pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 5: TRUST BADGES & FINAL CTA ── */}
      <section className="bg-[#FDFAF3] py-16 lg:py-20 relative z-10 text-center">
        <div className="pf-wrap">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="flex flex-wrap items-center justify-center gap-6 mb-10"
          >
            <div className={`flex items-center gap-2 text-[#3A332A] pf-type-caption font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              <CheckCircle2 size={16} className="text-[#7A5C12]" aria-hidden="true" />
              <span>
                {isRtl
                  ? 'لا دفع على الموقع — بعد التقييم المجاني'
                  : locale === 'fr'
                    ? 'Aucun paiement sur site — Après l’essai'
                    : 'No On-Site Payment — Arranged After Trial'}
              </span>
            </div>
            <div className={`flex items-center gap-2 text-[#3A332A] pf-type-caption font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              <ShieldCheck size={16} className="text-[#7A5C12]" aria-hidden="true" />
              <span>
                {isRtl
                  ? 'نخبة خريجي جامعة الأزهر'
                  : locale === 'fr'
                    ? 'Diplômés d’Al-Azhar vérifiés'
                    : 'Al-Azhar Scholarly Faculty'}
              </span>
            </div>
            <div className={`flex items-center gap-2 text-[#3A332A] pf-type-caption font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              <RotateCcw size={16} className="text-[#7A5C12]" aria-hidden="true" />
              <span>
                {isRtl ? 'ضمان الاسترداد والمرونة' : locale === 'fr' ? 'Garantie de satisfaction' : 'Satisfaction Guarantee'}
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="bg-[#091521] border border-gold-hi/35 rounded-[2rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#22314b] to-[#122038] pointer-events-none" aria-hidden="true" />
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted via-gold-hi to-gold-muted opacity-85" aria-hidden="true" />
            <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:90px_90px] opacity-[0.04] filter invert pointer-events-none" aria-hidden="true" />
            <div className="absolute -top-20 left-1/3 w-72 h-72 rounded-full bg-[#D4A843]/12 blur-[90px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

            <div className="relative z-10">
              <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {activeContent.cta.tag}
              </span>

              <h2 className={`pf-type-h2 text-parchment font-bold mb-4 max-w-2xl mx-auto ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {activeContent.cta.title}
              </h2>

              <p className={`pf-type-caption md:text-[15px] pf-measure mx-auto text-parchment/90 mb-8 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {activeContent.cta.subtitle}
              </p>

              <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                <Link
                  href={localePath(locale, '/book')}
                  className="btn-gold pf-control whitespace-nowrap rounded-full font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] w-full sm:w-auto"
                >
                  <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0" />
                  <span>{activeContent.cta.btn}</span>
                  {isRtl ? <ArrowLeft className="w-4 h-4 text-[#091521]" aria-hidden="true" /> : <ArrowRight className="w-4 h-4 text-[#091521]" aria-hidden="true" />}
                </Link>

                <Link
                  href={localePath(locale, '/programs')}
                  className="pf-control whitespace-nowrap rounded-full border border-gold-hi/55 bg-white/[0.06] backdrop-blur-md text-[#D4A843] hover:bg-gold-hi/15 font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] w-full sm:w-auto"
                >
                  <BookOpen className="w-4 h-4 text-[#D4A843] shrink-0" aria-hidden="true" />
                  <span>{activeContent.cta.btnCourses}</span>
                  {isRtl ? <ArrowLeft className="w-4 h-4 text-[#D4A843]" aria-hidden="true" /> : <ArrowRight className="w-4 h-4 text-[#D4A843]" aria-hidden="true" />}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </article>
  );
}
