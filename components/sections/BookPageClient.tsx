'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import { useBooking } from './useBooking';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Check,
  ArrowLeft,
  ArrowRight,
  Loader2,
  ShieldCheck,
  GraduationCap,
  Clock,
  BookOpen,
  Feather,
  Compass,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { CalendarCheckSvg } from '@/components/ui/AcademyIcons';
import {
  COUNTRIES,
  COMMON_TIMEZONES,
  zonesFor, suggestTimezone, internationalPhone, validPhone,
  detectCountry,
  DEFAULT_COUNTRY,
  findCountryByValue,
  getCountryLabel,
  syncWhatsappWithCountryDial,
} from '@/lib/countries';
import {
  PACKAGE_TO_FREQUENCY,
  calculatePackageDisplay,
  formatLiveTimezoneComparison,
  toDurationMinutes,
  type PackageId, type Tuition, planFor,
} from '@/lib/pricing';
import { preferredTimes, timeLabels } from '@/lib/portal';
import { isQuranFoundation, quranCourse } from '@/lib/quran-courses';
import { isArabicFoundation, arabicCourse } from '@/lib/arabic-courses';
import { isIslamicFoundation, islamicCourse } from '@/lib/islamic-courses';
import { normalizeLocale } from '@/lib/seo';
import { getBookingTrackForSlug, type BookingTrack } from '@/lib/course-routing';
import { getThankYouPath, markAssessmentFormSubmitted } from '@/lib/gtag';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.03 },
  },
};

const formSchema = z.object({
  program: z.enum(['quran', 'arabic', 'islamic']),
  frequency: z.enum(['1x', '2x', '3x']),
  duration: z.enum(['30min', '45min', '60min']),
  preferredTime: z.enum(preferredTimes),
  timezone: z.string().min(1, 'Timezone is required'),
  genderPreference: z.enum(['any', 'male', 'female']),
  studentName: z.string().min(2, 'Name must be at least 2 characters'),
  studentEmail: z.string().email('Please enter a valid email address'),
  studentAge: z.enum(['child', 'teen', 'adult']),
  studentGoals: z.string().min(10, 'Please write a brief summary (min 10 characters)'),
  whatsapp: z.string().min(5, 'WhatsApp number is required'),
  country: z.string().min(1, 'Country is required'),
}).refine(data => validPhone(internationalPhone(data.whatsapp, findCountryByValue(data.country) || DEFAULT_COUNTRY)), {
  path: ['whatsapp'], message: 'Invalid WhatsApp number',
});

type FormData = z.infer<typeof formSchema>;

interface CourseContext {
  id: string | null;
  title: string;
  track: BookingTrack;
}

export default function BookPageClient({ tuition }: { tuition: Tuition }) {
  const t = useTranslations('Booking');
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchQueryString = searchParams.toString();
  const isRtl = locale === 'ar';

  const [currentStep, setCurrentStep] = useState(1);
  const { failure, submitBooking } = useBooking(locale);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [detectedTz, setDetectedTz] = useState<string>('');
  const [isClientReady, setIsClientReady] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');
  const [courseContext, setCourseContext] = useState<CourseContext | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      program: 'quran',
      frequency: '2x',
      duration: '45min',
      timezone: 'UTC',
      preferredTime: 'flexible',
      genderPreference: 'any',
      studentName: '',
      studentEmail: '',
      studentAge: 'adult',
      studentGoals: '',
      whatsapp: DEFAULT_COUNTRY.dial + ' ',
      country: DEFAULT_COUNTRY.name,
    },
  });

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const detected = detectCountry();
      setCountry(detected);
      setValue('country', detected.name);
      setValue('whatsapp', detected.dial + ' ');
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz) {
          setDetectedTz(tz);
          setValue('timezone', tz);
        }
      } catch {
        // Fallback to UTC
      }
      setIsClientReady(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [setValue]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(searchQueryString);
      const trackParam = (params.get('track') || params.get('topic') || '').toLowerCase();
      const courseIdParam = (params.get('courseId') || '').trim();
      const courseParam = isQuranFoundation(courseIdParam)
        ? quranCourse(normalizeLocale(locale), courseIdParam).title
        : isArabicFoundation(courseIdParam)
          ? arabicCourse(normalizeLocale(locale), courseIdParam).title
          : isIslamicFoundation(courseIdParam)
            ? islamicCourse(normalizeLocale(locale), courseIdParam).title
            : (params.get('course') || '').trim();
      const planParam = (params.get('plan') || '').toLowerCase() as PackageId;
      const freqParam = (params.get('frequency') || '').toLowerCase();
      const durParam = (params.get('duration') || '').toLowerCase();
      const billingParam = (params.get('billing') || '').toLowerCase();

      // 1. Resolve canonical track (from explicit track or canonical courseId slug first; never rename tracks)
      let resolvedTrack: BookingTrack = 'quran';
      if (isQuranFoundation(courseIdParam)) {
        resolvedTrack = 'quran';
      } else if (isArabicFoundation(courseIdParam)) {
        resolvedTrack = 'arabic';
      } else if (isIslamicFoundation(courseIdParam)) {
        resolvedTrack = 'islamic';
      } else if (trackParam === 'arabic' || trackParam === 'islamic' || trackParam === 'quran') {
        resolvedTrack = trackParam;
      } else {
        const trackFromSlug = getBookingTrackForSlug(courseIdParam);
        if (trackFromSlug) {
          resolvedTrack = trackFromSlug;
        } else if (
          courseParam.toLowerCase().includes('arab') ||
          courseParam.includes('عرب') ||
          courseParam.includes('نحو')
        ) {
          resolvedTrack = 'arabic';
        } else if (/fiqh|creed|aqid|logic|usul|seerah|فقه|عقيدة|منطق/i.test(courseParam)) {
          resolvedTrack = 'islamic';
        }
      }
      setValue('program', resolvedTrack);

      // 2. Preserve selected course context ONLY when coming from a course page
      if (courseParam || courseIdParam) {
        setCourseContext({
          id: courseIdParam || null,
          title: courseParam || courseIdParam,
          track: resolvedTrack,
        });
        if (courseParam && !getValues('studentGoals')?.trim()) {
          const prefix =
            locale === 'ar'
              ? `أرغب في دراسة مقرر: ${courseParam}.`
              : locale === 'fr'
                ? `Programme souhaité : ${courseParam}.`
                : `Interested in studying: ${courseParam}.`;
          setValue('studentGoals', prefix);
        }
      } else {
        setCourseContext(null);
      }

      // 3. Apply selected pricing plan / frequency / duration / billing cycle
      const resolvedFreq: '1x' | '2x' | '3x' =
        freqParam === '1x' || freqParam === '2x' || freqParam === '3x'
          ? freqParam
          : planParam in PACKAGE_TO_FREQUENCY
            ? PACKAGE_TO_FREQUENCY[planParam]
            : '2x';
      setValue('frequency', resolvedFreq);

      const resolvedDuration: '30min' | '45min' | '60min' =
        durParam === '30' || durParam === '30min'
          ? '30min'
          : durParam === '60' || durParam === '60min'
            ? '60min'
            : '45min';
      setValue('duration', resolvedDuration);

      setBillingCycle(billingParam === 'quarterly' ? 'quarterly' : 'monthly');
    });
    return () => window.cancelAnimationFrame(raf);
  }, [searchQueryString, locale, setValue, getValues]);

  const watched = useWatch({ control });
  const selectedProgram = watched.program || 'quran';
  const selectedFrequency = watched.frequency || '2x';
  const selectedDuration = watched.duration || '45min';
  const selectedGender = watched.genderPreference || 'any';
  const selectedAge = watched.studentAge || 'adult';
  const selectedTimezone = watched.timezone || 'UTC';

  const currentPlanId = planFor(selectedFrequency);
  const planTierNames: Record<PackageId, string> = {
    starter: isRtl ? 'الباقة الأساسية' : locale === 'fr' ? 'Formule Débutant' : 'Starter Plan',
    optimal: isRtl ? 'الباقة القياسية' : locale === 'fr' ? 'Formule Standard' : 'Optimal Plan',
    intensive: isRtl ? 'الباقة المكثفة' : locale === 'fr' ? 'Formule Intensive' : 'Intensive Plan',
  };
  const billingUnit =
    billingCycle === 'quarterly'
      ? isRtl
        ? 'ربع سنوي'
        : locale === 'fr'
          ? 'trim.'
          : 'quarter'
      : isRtl
        ? 'شهر'
        : locale === 'fr'
          ? 'mois'
          : 'mo';

  const planCalc = calculatePackageDisplay({
    tuition,
    duration: toDurationMinutes(selectedDuration),
    pkgId: currentPlanId,
    billingCycle,
    equivalentLabel: isRtl ? 'ما يعادل' : locale === 'fr' ? 'équiv.' : 'equiv.',
    perMonthLabel: isRtl ? 'شهريا' : locale === 'fr' ? 'mois' : 'mo',
    saveLabel: isRtl ? 'وفر' : locale === 'fr' ? 'Économisez' : 'Save',
    perClassUnit: isRtl ? 'حصة' : locale === 'fr' ? 'séance' : 'class',
  });
  const activeCourse =
    courseContext && courseContext.track === selectedProgram ? courseContext : null;

  const liveZoneTimes = isClientReady
    ? formatLiveTimezoneComparison(selectedTimezone, locale)
    : { localTime: '', cairoTime: '' };

  const timezoneOptions = Array.from(
    new Set([
      ...zonesFor(country),
      ...(detectedTz ? [detectedTz] : []),
      ...(selectedTimezone && selectedTimezone !== detectedTz ? [selectedTimezone] : []),
      ...COMMON_TIMEZONES,
    ]),
  );

  const handleCountrySelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextCountry = findCountryByValue(e.target.value) || DEFAULT_COUNTRY;
    const prevDial = country.dial;
    setCountry(nextCountry);
    setValue('timezone', suggestTimezone(nextCountry, getValues('timezone'), detectedTz), { shouldValidate: true });
    setValue('country', nextCountry.name, { shouldValidate: true });
    setValue(
      'whatsapp',
      syncWhatsappWithCountryDial(getValues('whatsapp'), prevDial, nextCountry.dial),
    );
  };

  const handleStepNavigation = async (targetStep: number) => {
    if (targetStep === currentStep || isSuccess) return;
    if (targetStep < currentStep) {
      setCurrentStep(targetStep);
      return;
    }
    if (currentStep === 1 && targetStep >= 2) {
      const okStep1 = await trigger(['program', 'frequency', 'duration']);
      if (!okStep1) return;
    }
    if (targetStep === 3) {
      const okStep2 = await trigger([
        'timezone',
        'preferredTime',
        'genderPreference',
        'studentName',
        'studentEmail',
        'studentAge',
        'studentGoals',
        'whatsapp',
        'country',
      ]);
      if (!okStep2) {
        if (currentStep === 1) setCurrentStep(2);
        return;
      }
    }
    setCurrentStep(targetStep);
  };

  const handleNextStep = async () => {
    if (currentStep === 1) {
      const isValid = await trigger(['program', 'frequency', 'duration']);
      if (isValid) setCurrentStep(2);
    } else if (currentStep === 2) {
      const isValid = await trigger([
        'timezone',
        'preferredTime',
        'genderPreference',
        'studentName',
        'studentEmail',
        'studentAge',
        'studentGoals',
        'whatsapp',
        'country',
      ]);
      if (isValid) setCurrentStep(3);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const submissionPayload = {
        ...data,
        billingCycle,
        planId: currentPlanId,
        courseId: activeCourse?.id || null,
        courseTitle: activeCourse?.title || null,
      };
      if (await submitBooking(submissionPayload)) {
        markAssessmentFormSubmitted({ source: 'book_page', track: data.program });
        setIsSuccess(true);
        router.push(getThankYouPath(locale));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    {
      number: 1,
      title: isRtl ? 'المسار والجدول' : locale === 'fr' ? 'Cursus & Rythme' : 'Track & Pace',
      shortTitle: isRtl ? 'المسار' : locale === 'fr' ? 'Cursus' : 'Track',
      sub: isRtl ? 'اختر العلم ومعدل الحصص' : locale === 'fr' ? 'Matière et fréquence' : 'Choose syllabus & schedule',
    },
    {
      number: 2,
      title: isRtl ? 'البيانات وتفضيل المعلم' : locale === 'fr' ? 'Profil & Enseignant' : 'Profile & Scholar',
      shortTitle: isRtl ? 'البيانات' : locale === 'fr' ? 'Profil' : 'Details',
      sub: isRtl ? 'بيانات الطالب والتواصل' : locale === 'fr' ? 'Coordonnées et objectifs' : 'Student details & goals',
    },
    {
      number: 3,
      title: isRtl ? 'المراجعة والتأكيد' : locale === 'fr' ? 'Vérifier & Confirmer' : 'Review & Confirm',
      shortTitle: isRtl ? 'التأكيد' : locale === 'fr' ? 'Valider' : 'Confirm',
      sub: isRtl ? 'إتمام حجز التقييم المجاني' : locale === 'fr' ? 'Finaliser le bilan gratuit' : 'Lock in your free session',
    },
  ];

  const programOptions = [
    {
      id: 'quran' as const,
      icon: BookOpen,
      title: isRtl ? 'القرآن الكريم والتجويد' : locale === 'fr' ? 'Coran & Tajwid' : 'Quran & Tajweed',
      desc: isRtl ? 'تصحيح التلاوة والحفظ بالسند المتصل.' : locale === 'fr' ? 'Récitation et mémorisation sous Isnad.' : 'Certified Ijaza scholars & live recitation.',
    },
    {
      id: 'arabic' as const,
      icon: Feather,
      title: isRtl ? 'اللغة العربية الفصحى' : locale === 'fr' ? 'Arabe Classique' : 'Classical Arabic',
      desc: isRtl ? 'النحو والصرف والقراءة والبيان.' : locale === 'fr' ? 'Grammaire, lecture et éloquence.' : 'Grammar, reading fluency & eloquence.',
    },
    {
      id: 'islamic' as const,
      icon: Compass,
      title: isRtl ? 'العلوم الشرعية' : locale === 'fr' ? 'Sciences Islamiques' : 'Islamic Studies',
      desc: isRtl ? 'الفقه والعقيدة والتفسير والسيرة.' : locale === 'fr' ? 'Fiqh, Aqida, Tafsir et Sira.' : 'Fiqh, Aqidah, Tafsir & Seerah.',
    },
  ];

  const frequencyLabels: Record<'1x' | '2x' | '3x', string> = {
    '1x': isRtl ? 'حصة / أسبوع' : locale === 'fr' ? '1 séance / sem.' : '1x / week',
    '2x': isRtl ? 'حصتان / أسبوع' : locale === 'fr' ? '2 séances / sem.' : '2x / week',
    '3x': isRtl ? '3 حصص / أسبوع' : locale === 'fr' ? '3 séances / sem.' : '3x / week',
  };

  const durationLabels: Record<'30min' | '45min' | '60min', string> = {
    '30min': isRtl ? '30 دقيقة' : '30 mins',
    '45min': isRtl ? '45 دقيقة' : '45 mins',
    '60min': isRtl ? '60 دقيقة' : '60 mins',
  };

  const genderShortLabels: Record<'any' | 'male' | 'female', string> = {
    any: isRtl ? 'لا تفضيل (الكل)' : locale === 'fr' ? 'Indifférent' : 'Any Scholar',
    male: isRtl ? 'معلم (رجل)' : locale === 'fr' ? 'Enseignant' : 'Male Scholar',
    female: isRtl ? 'معلمة (امرأة)' : locale === 'fr' ? 'Enseignante' : 'Female Scholar',
  };

  const ageShortLabels: Record<'child' | 'teen' | 'adult', string> = {
    child: isRtl ? 'طفل (5–12)' : locale === 'fr' ? 'Enfant (5–12)' : 'Child (5–12)',
    teen: isRtl ? 'يافع (13–18)' : locale === 'fr' ? 'Ado (13–18)' : 'Teen (13–18)',
    adult: isRtl ? 'بالغ (+18)' : locale === 'fr' ? 'Adulte (+18)' : 'Adult (18+)',
  };

  const selectedTrackTitle =
    programOptions.find((p) => p.id === selectedProgram)?.title || programOptions[0].title;

  const inputClass = `w-full h-9 bg-[#FDFAF3] border border-gold-muted/25 text-midnight px-3 rounded-xl text-[13px] focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all duration-200 placeholder:text-[#4A4035]/60 ${
    isRtl ? 'font-cairo' : 'font-dm'
  }`;
  const labelClass = `block text-[11px] font-bold uppercase tracking-wider text-[#3A332A] mb-1 ${
    isRtl ? 'font-cairo' : 'font-dm'
  }`;

  return (
    <section className="bg-[#FDFAF3] min-h-screen pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 lg:pb-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDFAF3] to-[#F2ECD8]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10">
        {/* Compact Page Header */}
        <motion.div
          className="text-center mb-3 sm:mb-5 lg:mb-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span
            variants={fadeInUp}
            className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-1 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {isRtl ? 'جلسة تقييم مجانية' : locale === 'fr' ? 'ÉVALUATION GRATUITE' : 'COMPLIMENTARY ASSESSMENT'}
          </motion.span>
          <motion.h1
            variants={fadeInUp}
            className={`text-[28px] leading-tight sm:pf-type-h1 text-midnight font-bold mb-1 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}
          >
            {t('title')}
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className={`hidden sm:block text-[14px] md:text-[15px] max-w-3xl mx-auto text-[#3A332A] ${isRtl ? 'font-cairo' : 'font-dm'}`}
          >
            {t('subtitle')}
          </motion.p>
        </motion.div>

        {/* FULL-WIDTH INTERACTIVE PROGRESS BAR (Spans Edge-to-Edge across pf-wrap) */}
        <motion.nav
          aria-label={isRtl ? 'مراحل الحجز' : locale === 'fr' ? 'Étapes de réservation' : 'Booking Steps'}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-full mb-3 sm:mb-5"
        >
          <div className="relative bg-white border border-gold-muted/25 rounded-2xl p-2 sm:p-2.5 shadow-[0_8px_24px_rgba(9,21,33,0.05)]">
            <div className="grid grid-cols-3 gap-2 sm:gap-3 relative z-10">
              {steps.map((s) => {
                const isActive = currentStep === s.number;
                const isCompleted = currentStep > s.number;

                return (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => handleStepNavigation(s.number)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 px-2 sm:px-4 py-2 rounded-xl border text-center sm:text-start transition-all duration-250 cursor-pointer ${
                      isActive
                        ? 'bg-[#091521] border-[#D4A843]/55 text-[#FDFAF3] shadow-md'
                        : isCompleted
                          ? 'bg-[#FBF6E8] border-[#D4A843]/40 text-midnight hover:border-[#D4A843]'
                          : 'bg-[#FDFAF3]/70 border-transparent text-[#4A4035] hover:bg-[#FDFAF3] hover:border-gold-muted/25'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-[12px] font-bold font-dm shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#D4A843] text-[#091521]'
                          : isCompleted
                            ? 'bg-[#7A5C12] text-white'
                            : 'bg-white border border-gold-muted/30 text-[#4A4035]'
                      }`}
                    >
                      {isCompleted ? <Check size={14} aria-hidden="true" /> : `0${s.number}`}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block text-[12px] sm:text-[13px] font-bold leading-tight sm:truncate ${
                          isActive ? 'text-[#FDFAF3]' : isCompleted ? 'text-[#091521]' : 'text-[#3A332A]'
                        } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                      >
                        <span className="hidden sm:inline">{s.title}</span>
                        <span className="sm:hidden">{s.shortTitle}</span>
                      </span>
                      <span
                        className={`hidden md:block text-[11px] leading-tight truncate mt-0.5 ${
                          isActive ? 'text-[#D4A843]' : 'text-[#4A4035]/80'
                        } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                      >
                        {s.sub}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.nav>

        {/* ONE UNIFIED INSTITUTIONAL BOOKING CARD (Dark Vertical Assurance Column Fused with Form Pane) */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-full bg-white border border-[#D4A843]/30 rounded-3xl shadow-[0_24px_65px_rgba(9,21,33,0.12)] overflow-hidden relative"
        >
          {/* Full-width unified top gold accent hairline */}
          <div
            className="h-[3px] w-full bg-gradient-to-r from-[#B8841A] via-[#E8C97A] to-[#B8841A]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* LEFT VERTICAL PANEL: Integrated Dark Institutional Column + Live Summary */}
            <aside className="order-2 lg:order-1 lg:col-span-4 bg-[#091521] text-[#F2ECD8] p-5 lg:p-6 flex flex-col justify-between gap-5 relative overflow-hidden text-start">
              <div
                className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:65px_65px] opacity-[0.045] filter invert pointer-events-none"
                aria-hidden="true"
              />
              <MotionLoop
                className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-[#D4A843]/[0.12] blur-3xl animate-soft-pulse pointer-events-none"
                aria-hidden="true"
              />

              {/* Top: Academy Value Promises */}
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 mb-3">
                  <Image
                    src="/logo-new.webp"
                    alt=""
                    aria-hidden="true"
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain shrink-0"
                  />
                  <span
                    className={`text-[11px] uppercase tracking-[0.18em] text-[#D4A843] font-bold ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {isRtl ? 'ماذا تتضمن الجلسة؟' : locale === 'fr' ? 'CE QUI EST INCLUS' : 'WHAT IS INCLUDED'}
                  </span>
                </div>

                <h2
                  className={`text-[20px] leading-snug font-bold lining-nums text-[#FDFAF3] mb-1.5 ${
                    isRtl ? 'font-amiri' : 'font-cormorant'
                  }`}
                >
                  {isRtl
                    ? 'جلسة تقييم تشخيصية مجانية'
                    : locale === 'fr'
                      ? 'Évaluation Diagnostique Gratuite'
                      : 'Free 1-on-1 Diagnostic'}
                </h2>
                <p
                  className={`text-[13px] text-[#F2ECD8]/80 leading-relaxed mb-4 ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  {isRtl
                    ? 'تقييم دقيق لمستواك الحالي ووضع خطة دراسية مخصصة دون أي التزام.'
                    : locale === 'fr'
                      ? 'Un bilan complet en direct pour définir votre programme sans engagement.'
                      : 'Assess your current level and map a tailored study roadmap with zero obligation.'}
                </p>

                <ul className={`space-y-2.5 text-[13px] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  <li className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#D4A843] shrink-0">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[#F2ECD8]/92 leading-snug">
                      {isRtl
                        ? 'مقابلة مباشرة مع معلم أزهري مجاز'
                        : locale === 'fr'
                          ? "Séance avec un savant d'Al-Azhar"
                          : 'Live session with an Azhari scholar'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#D4A843] shrink-0">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[#F2ECD8]/92 leading-snug">
                      {isRtl
                        ? 'تأكيد الموعد خلال 12 ساعة عبر واتساب'
                        : locale === 'fr'
                          ? 'Confirmation WhatsApp sous 12h'
                          : 'Schedule confirmed within 12 hours'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#D4A843] shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[#F2ECD8]/92 leading-snug">
                      {isRtl
                        ? 'بدون بطاقة بنكية أو التزام مسبق'
                        : locale === 'fr'
                          ? 'Sans carte bancaire ni engagement'
                          : 'No card required & zero obligation'}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Bottom: Live Dynamic Summary Card inside Dark Sidebar */}
              <div className="relative z-10 glass-dark-card border border-[#D4A843]/30 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D4A843]/20">
                  <span
                    className={`text-[11px] uppercase tracking-wider text-[#D4A843] font-bold ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {isRtl ? 'ملخص اختيارك' : locale === 'fr' ? 'VOTRE SÉLECTION' : 'YOUR SELECTION'}
                  </span>
                  <span className="text-[11px] font-bold text-[#F2ECD8]/75 font-dm">
                    0{currentStep} / 03
                  </span>
                </div>

                <div className={`space-y-1.5 text-[12.5px] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#F2ECD8]/65">
                      {isRtl ? 'المسار:' : locale === 'fr' ? 'Cursus :' : 'Track:'}
                    </span>
                    <span className="font-bold text-[#FDFAF3] truncate">{selectedTrackTitle}</span>
                  </div>
                  {activeCourse && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#F2ECD8]/65">
                        {isRtl ? 'المقرر:' : locale === 'fr' ? 'Cours :' : 'Course:'}
                      </span>
                      <span className="font-semibold text-[#E8C97A] text-end break-words">{activeCourse.title}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#F2ECD8]/65">
                      {isRtl ? 'الجدول:' : locale === 'fr' ? 'Rythme :' : 'Pace:'}
                    </span>
                    <span className="font-bold text-[#D4A843]">
                      {frequencyLabels[selectedFrequency]} · {durationLabels[selectedDuration]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#F2ECD8]/65">
                      {isRtl ? 'خطة الدراسة:' : locale === 'fr' ? 'Forfait étude :' : 'Study Plan:'}
                    </span>
                    <span className="font-bold text-[#FDFAF3] lining-nums">
                      {planCalc.amount}/{billingUnit} ({planCalc.perSession})
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#F2ECD8]/65">
                      {isRtl ? 'جلسة التقييم:' : locale === 'fr' ? 'Évaluation :' : 'Assessment:'}
                    </span>
                    <span className="font-bold text-[#4ADE80]">
                      {isRtl ? 'مجانية (0$)' : locale === 'fr' ? 'Gratuite (0 $)' : 'Free ($0)'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#F2ECD8]/65">
                      {isRtl ? 'المعلم:' : locale === 'fr' ? 'Tuteur :' : 'Scholar:'}
                    </span>
                    <span className="font-semibold text-[#FDFAF3]">
                      {genderShortLabels[selectedGender]}
                    </span>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT INTERACTIVE FORM PANEL (Integrated Inside Same Unified Card) */}
            <div className="order-1 lg:order-2 lg:col-span-8 bg-white p-4 sm:p-5 lg:p-7 flex flex-col justify-between text-start relative">
              {isSuccess ? (
                <div className="text-center py-12 flex flex-col items-center my-auto">
                  <div className="w-14 h-14 bg-gold/15 border border-gold rounded-full flex items-center justify-center text-[#7A5C12] mb-5">
                    <Check size={26} aria-hidden="true" />
                  </div>
                  <h2 className={`pf-type-h2 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {t('successTitle')}
                  </h2>
                  <p className={`text-[14.5px] pf-measure text-[#3A332A] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {t('successDesc')}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    if (currentStep < 3) {
                      e.preventDefault();
                      void handleNextStep();
                      return;
                    }
                    void handleSubmit(onSubmit)(e);
                  }}
                  className="h-full flex flex-col justify-between gap-5"
                >
                  <AnimatePresence mode="wait">
                    {/* ═══ STEP 1: Track + Frequency + Duration ═══ */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: isRtl ? -14 : 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isRtl ? 14 : -14 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-3 sm:space-y-4"
                      >
                        <div>
                          <h2 className={`text-[19px] sm:pf-type-h3 font-bold text-midnight mb-0.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                            {t('step1')}
                          </h2>
                          <p className={`hidden sm:block text-[13px] text-[#4A4035] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {isRtl
                              ? 'اختر مسارك الرئيسي وعدد الحصص المناسبة أسبوعياً.'
                              : locale === 'fr'
                                ? 'Sélectionnez votre discipline et votre rythme hebdomadaire.'
                                : 'Select your primary subject and preferred weekly study pace.'}
                          </p>
                        </div>

                        {/* 3 Crisp Track Cards Side-by-Side on Desktop, Compact Rows on Mobile */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                          {programOptions.map((item) => {
                            const active = selectedProgram === item.id;
                            const IconComp = item.icon;
                            return (
                              <label
                                key={item.id}
                                className={`flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-2.5 sm:gap-0 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border cursor-pointer transition-all duration-200 ${
                                  active
                                    ? 'bg-[#091521] border-[#D4A843] text-[#FDFAF3] shadow-lg'
                                    : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold hover:bg-white'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="program"
                                  value={item.id}
                                  checked={active}
                                  onChange={() => setValue('program', item.id)}
                                  className="sr-only"
                                />
                                <div className="flex items-center justify-between gap-2 sm:mb-2.5 shrink-0 sm:w-full">
                                  <div
                                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center border ${
                                      active
                                        ? 'bg-[#D4A843] border-[#D4A843] text-[#091521]'
                                        : 'bg-white border-gold-muted/25 text-[#7A5C12]'
                                    }`}
                                  >
                                    <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                                  </div>
                                  <span
                                    className={`hidden sm:flex w-5 h-5 rounded-full border items-center justify-center shrink-0 ${
                                      active ? 'border-[#D4A843] bg-[#D4A843]/20' : 'border-gold-muted/40 bg-white'
                                    }`}
                                  >
                                    {active && <span className="w-2.5 h-2.5 rounded-full bg-[#D4A843]" />}
                                  </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p
                                    className={`font-bold text-[13.5px] sm:text-[14px] leading-snug sm:mb-1 ${
                                      active ? 'text-[#D4A843]' : 'text-midnight'
                                    } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                                  >
                                    {item.title}
                                  </p>
                                  <p
                                    className={`hidden sm:block text-[12px] leading-snug ${
                                      active ? 'text-[#F2ECD8]/85' : 'text-[#4A4035]'
                                    } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                                  >
                                    {item.desc}
                                  </p>
                                  {active && courseContext && courseContext.track === item.id && (
                                    <p
                                      className={`text-[11px] sm:text-[11.5px] leading-snug font-semibold text-[#FDFAF3] bg-white/10 border border-[#D4A843]/45 rounded-lg px-2 py-0.5 mt-1 whitespace-normal break-words ${
                                        isRtl ? 'font-cairo' : 'font-dm'
                                      }`}
                                      title={courseContext.title}
                                    >
                                      {courseContext.title}
                                    </p>
                                  )}
                                </div>
                                <span
                                  className={`sm:hidden w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                    active ? 'border-[#D4A843] bg-[#D4A843]/20' : 'border-gold-muted/40 bg-white'
                                  }`}
                                >
                                  {active && <span className="w-2 h-2 rounded-full bg-[#D4A843]" />}
                                </span>
                              </label>
                            );
                          })}
                        </div>

                        {/* Weekly Frequency & Duration Side-by-Side */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-4 pt-0.5">
                          <div>
                            <span className={labelClass}>{t('frequency')}</span>
                            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                              {(['1x', '2x', '3x'] as const).map((freq) => (
                                <button
                                  key={freq}
                                  type="button"
                                  onClick={() => setValue('frequency', freq)}
                                  className={`h-8 sm:h-9 px-1.5 sm:px-2 rounded-xl border text-[12px] sm:text-[12.5px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                                    selectedFrequency === freq
                                      ? 'bg-[#091521] border-gold text-[#D4A843] shadow-sm'
                                      : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                                  } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                                >
                                  {frequencyLabels[freq]}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className={labelClass}>{t('duration')}</span>
                            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                              {(['30min', '45min', '60min'] as const).map((dur) => (
                                <button
                                  key={dur}
                                  type="button"
                                  onClick={() => setValue('duration', dur)}
                                  className={`h-8 sm:h-9 px-1.5 sm:px-2 rounded-xl border text-[12px] sm:text-[12.5px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                                    selectedDuration === dur
                                      ? 'bg-[#091521] border-gold text-[#D4A843] shadow-sm'
                                      : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                                  } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                                >
                                  {durationLabels[dur]}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Live Tuition & Billing Cycle Strip inside Step 1 */}
                        <div className={`flex flex-wrap items-center justify-between gap-2 bg-[#FDFAF3] border border-[#D4A843]/35 rounded-xl px-3 py-2 text-[12px] sm:text-[12.5px] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          <div className="flex flex-wrap items-center gap-1.5 font-bold text-midnight lining-nums">
                            <span className="text-[#7A5C12]">{planTierNames[currentPlanId]}:</span>
                            <span>
                              {planCalc.amount}/{billingUnit}
                            </span>
                            <span className="text-[#4A4035] font-medium">
                              ({planCalc.perSession})
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#065F46]/20">
                              {isRtl ? 'التقييم: $0 مجاناً' : locale === 'fr' ? 'Bilan : 0 $ Gratuit' : 'Assessment: $0 Free'}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 bg-white border border-gold-muted/25 rounded-full p-0.5">
                            <button
                              type="button"
                              onClick={() => setBillingCycle('monthly')}
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                                billingCycle === 'monthly'
                                  ? 'bg-[#091521] text-[#D4A843]'
                                  : 'text-[#4A4035] hover:text-midnight'
                              }`}
                            >
                              {isRtl ? 'شهري' : locale === 'fr' ? 'Mensuel' : 'Monthly'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setBillingCycle('quarterly')}
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                                billingCycle === 'quarterly'
                                  ? 'bg-[#091521] text-[#D4A843]'
                                  : 'text-[#4A4035] hover:text-midnight'
                              }`}
                            >
                              {isRtl ? 'ربع سنوي -10%' : locale === 'fr' ? 'Trim. -10%' : 'Quarterly -10%'}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* ═══ STEP 2: Scholar Preference + Student Profile ═══ */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: isRtl ? -14 : 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isRtl ? 14 : -14 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-3"
                      >
                        <div className="mb-1">
                          <h2 className={`pf-type-h3 font-bold text-midnight mb-0.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                            {t('step4')}
                          </h2>
                          <p className={`text-[13px] text-[#4A4035] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {isRtl
                              ? 'أكمل بياناتك ليتم ترشيح المعلم المناسب وإرسال رابط زووم.'
                              : locale === 'fr'
                                ? 'Renseignez vos coordonnées pour recevoir votre lien Zoom sous 12h.'
                                : 'Share your details so our coordinator can assign the best scholar for you.'}
                          </p>
                        </div>

                        {/* Scholar Gender + Age Group */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <span className={labelClass}>{t('preferredGender')}</span>
                            <div className="grid grid-cols-3 gap-2">
                              {(['any', 'male', 'female'] as const).map((g) => (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => setValue('genderPreference', g)}
                                  className={`h-9 px-2 rounded-xl border text-[12px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                                    selectedGender === g
                                      ? 'bg-[#091521] border-gold text-[#D4A843] shadow-sm'
                                      : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                                  } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                                >
                                  {genderShortLabels[g]}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className={labelClass}>{t('studentAge')}</span>
                            <div className="grid grid-cols-3 gap-2">
                              {(['child', 'teen', 'adult'] as const).map((ageOpt) => (
                                <button
                                  key={ageOpt}
                                  type="button"
                                  onClick={() => setValue('studentAge', ageOpt)}
                                  className={`h-9 px-2 rounded-xl border text-[12px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                                    selectedAge === ageOpt
                                      ? 'bg-[#091521] border-gold text-[#D4A843] shadow-sm'
                                      : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                                  } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                                >
                                  {ageShortLabels[ageOpt]}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Female Scholar Reassurance Note */}
                        <p className={`text-[11.5px] text-[#3A332A] bg-[#FBF6E8] border border-gold-muted/25 rounded-lg px-3 py-1.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {isRtl
                            ? 'تتوفر معلمات أزهريات مجازات للأخوات والأطفال، ويمكن طلب إجراء جلسة التقييم الأولى مع معلمة مباشرة.'
                            : locale === 'fr'
                              ? 'Des enseignantes diplômées d’Al-Azhar sont disponibles sur demande pour les sœurs et enfants, dès la séance d’évaluation.'
                              : 'Female Al-Azhar scholars are available upon request for sisters and children — your free assessment can also be with a female teacher.'}
                        </p>

                        {/* Name & Email */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="book-studentName" className={labelClass}>
                              {t('studentName')}
                            </label>
                            <input
                              id="book-studentName"
                              type="text"
                              placeholder={isRtl ? 'عبدالله الفارسي' : 'Abdullah Al-Farsi'}
                              {...register('studentName')}
                              className={inputClass}
                            />
                            {errors.studentName && (
                              <p className="text-[#B91C1C] text-[11.5px] mt-1 font-semibold">{t('validationName')}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="book-studentEmail" className={labelClass}>
                              {t('studentEmail')}
                            </label>
                            <input
                              id="book-studentEmail"
                              type="email"
                              placeholder="student@example.com"
                              {...register('studentEmail')}
                              className={inputClass}
                            />
                            {errors.studentEmail && (
                              <p className="text-[#B91C1C] text-[11.5px] mt-1 font-semibold">{t('validationEmail')}</p>
                            )}
                          </div>
                        </div>

                        {/* Country, WhatsApp, Timezone */}
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                          <div className="sm:col-span-3">
                            <label htmlFor="book-country" className={labelClass}>{t('countryLabel')}</label>
                            <select
                              id="book-country"
                              value={country.code}
                              onChange={handleCountrySelect}
                              className={`${inputClass} cursor-pointer`}
                            >
                              {COUNTRIES.map((c) => (
                                <option key={c.code} value={c.code}>
                                  {c.flag} {getCountryLabel(c, locale)}
                                </option>
                              ))}
                            </select>
                            <input type="hidden" {...register('country')} />
                          </div>

                          <div className="sm:col-span-5">
                            <label htmlFor="book-whatsapp" className={labelClass}>
                              {t('whatsapp')}
                            </label>
                            <div className="h-9 flex items-center rounded-xl border border-gold-muted/25 bg-[#FDFAF3] overflow-hidden focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/15">
                              <span
                                className={`h-full px-2.5 bg-parchment/50 border-e border-gold-muted/15 text-[12px] font-semibold text-[#3A332A] shrink-0 flex items-center gap-1 ${
                                  isRtl ? 'font-cairo' : 'font-dm'
                                }`}
                              >
                                <span aria-hidden="true">{country.flag}</span>
                              </span>
                              <input
                                type="tel" dir="ltr" autoComplete="tel"
                                id="book-whatsapp"
                                placeholder={country.dial + " …"}
                                {...register('whatsapp')}
                                className={`flex-1 min-w-0 h-full px-2.5 bg-transparent text-midnight text-[13px] border-0 focus:outline-none placeholder:text-[#4A4035]/60 ${
                                  isRtl ? 'font-noto' : 'font-dm'
                                }`}
                              />
                            </div>
                            {errors.whatsapp && (
                              <p className="text-[#B91C1C] text-[11.5px] mt-1 font-semibold">{t('validationWhatsapp')}</p>
                            )}
                          </div>

                          <div className="sm:col-span-4">
                            <label htmlFor="book-timezone" className={labelClass}>
                              {t('timeZone')}
                            </label>
                            <select
                              id="book-timezone"
                              {...register('timezone')}
                              className={`${inputClass} cursor-pointer`}
                            >
                              {timezoneOptions.map((tz) => (
                                <option key={tz} value={tz}>
                                  {tz.replace(/_/g, ' ')}
                                </option>
                              ))}
                            </select>
                            {errors.timezone && (
                              <p className="text-[#B91C1C] text-[11.5px] mt-1 font-semibold">{errors.timezone.message}</p>
                            )}
                          </div>
                        </div>

                        {liveZoneTimes.localTime && (
                          <p className={`text-[11.5px] text-[#4A4035] flex items-center gap-1.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            <Clock size={12} className="text-[#7A5C12] shrink-0" aria-hidden="true" />
                            <span>
                              {isRtl
                                ? `الحصص متاحة 24 ساعة حسب توقيتك (${selectedTimezone.replace(/_/g, ' ')}: الآن ${liveZoneTimes.localTime} · القاهرة ${liveZoneTimes.cairoTime})`
                                : locale === 'fr'
                                  ? `Cours flexibles 24h/24 sur votre fuseau (${selectedTimezone.replace(/_/g, ' ')} : ${liveZoneTimes.localTime} · Le Caire ${liveZoneTimes.cairoTime})`
                                  : `Classes run 24/7 matched to your timezone (${selectedTimezone.replace(/_/g, ' ')}: now ${liveZoneTimes.localTime} · Cairo ${liveZoneTimes.cairoTime})`}
                            </span>
                          </p>
                        )}

                        <fieldset className="min-w-0">
                          <legend className={labelClass}>
                            {isRtl ? 'الموعد المفضّل بتوقيتك المحلي' : locale === 'fr' ? 'Créneau préféré en heure locale' : 'Preferred time in your time zone'}
                          </legend>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {preferredTimes.map(time => <label key={time} className="cursor-pointer">
                              <input className="sr-only peer" type="radio" value={time} {...register('preferredTime')}/>
                              <span className="flex items-center justify-center text-center min-h-10 rounded-xl border border-gold-muted/30 px-2 py-1 text-xs font-semibold text-midnight peer-checked:bg-midnight peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-gold">
                                {timeLabels(locale)[time]}
                              </span>
                            </label>)}
                          </div>
                          <p className="mt-1.5 text-xs text-stone">
                            {isRtl ? 'سيؤكّد المنسق الموعد معك حسب التوافر.' : locale === 'fr' ? 'Le créneau sera confirmé selon les disponibilités.' : 'Your coordinator will confirm a time based on availability.'}
                          </p>
                        </fieldset>

                        {/* Educational Goals */}
                        <div>
                          <label htmlFor="book-goals" className={labelClass}>
                            {t('studentGoals')}
                          </label>
                          <textarea
                            id="book-goals"
                            rows={2}
                            placeholder={t('goalsPlaceholder')}
                            {...register('studentGoals')}
                            className={`w-full bg-[#FDFAF3] border border-gold-muted/25 text-midnight px-3 py-2 rounded-xl text-[13px] focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all duration-200 placeholder:text-[#4A4035]/60 resize-none ${
                              isRtl ? 'font-cairo' : 'font-dm'
                            }`}
                          />
                          {errors.studentGoals && (
                            <p className="text-[#B91C1C] text-[11.5px] mt-1 font-semibold">{t('validationGoals')}</p>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* ═══ STEP 3: Review & Confirm ═══ */}
                    {currentStep === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: isRtl ? -14 : 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isRtl ? 14 : -14 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-4"
                      >
                        <div>
                          <h2 className={`pf-type-h3 font-bold text-midnight mb-0.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                            {t('step5')}
                          </h2>
                          <p className={`text-[13px] text-[#4A4035] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {isRtl
                              ? 'راجع بياناتك واضغط تأكيد لإرسال طلب الحصة التجريبية.'
                              : locale === 'fr'
                                ? 'Vérifiez vos informations puis confirmez votre séance d’essai.'
                                : 'Review your study preferences and confirm your free trial request.'}
                          </p>
                        </div>

                        <div
                          className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#FDFAF3] border border-gold-muted/25 rounded-2xl p-4 text-[13px] ${
                            isRtl ? 'font-cairo' : 'font-dm'
                          }`}
                        >
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('step1')}
                            </span>
                            <span className="font-bold text-midnight block">{selectedTrackTitle}</span>
                            {activeCourse && (
                              <span className="text-[11.5px] font-semibold text-[#7A5C12] block mt-0.5 break-words">
                                {activeCourse.title}
                              </span>
                            )}
                          </div>
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('frequency')} & {t('duration')}
                            </span>
                            <span className="font-bold text-midnight lining-nums block">
                              {planTierNames[currentPlanId]} · {frequencyLabels[selectedFrequency]} · {durationLabels[selectedDuration]}
                            </span>
                            <span className="text-[11.5px] font-semibold text-[#065F46] block mt-0.5 lining-nums">
                              {planCalc.amount}/{billingUnit} ({planCalc.perSession}) ·{' '}
                              {isRtl ? 'التقييم الأول: $0' : locale === 'fr' ? '1er bilan : 0 $' : '1st Assessment: $0'}
                            </span>
                          </div>
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('preferredGender')}
                            </span>
                            <span className="font-bold text-midnight">{genderShortLabels[selectedGender]}</span>
                          </div>
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('studentAge')}
                            </span>
                            <span className="font-bold text-midnight">{ageShortLabels[selectedAge]}</span>
                          </div>
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('studentName')}
                            </span>
                            <span className="font-bold text-midnight truncate block">
                              {watched.studentName || '—'}
                            </span>
                          </div>
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('studentEmail')}
                            </span>
                            <span className="font-bold text-midnight truncate block">
                              {watched.studentEmail || '—'}
                            </span>
                          </div>
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('whatsapp')}
                            </span>
                            <span className="font-bold text-midnight" dir="ltr">
                              <bdi dir="ltr">{internationalPhone(watched.whatsapp || '', country) || '—'}</bdi>
                            </span>
                          </div>
                          <div className="bg-white rounded-xl p-2.5 border border-gold-muted/15">
                            <span className="block text-[10.5px] uppercase tracking-wider text-[#7A5C12] font-bold">
                              {t('countryLabel')} · {t('timeZone')}
                            </span>
                            <span className="font-bold text-midnight break-words block">
                              {getCountryLabel(country,locale)} · <bdi>{watched.timezone?.replaceAll('_', ' ')}</bdi>
                            </span>
                            <span className="text-sm text-midnight block">
                              {isRtl ? 'الموعد المفضّل' : locale === 'fr' ? 'Créneau préféré' : 'Preferred time'} · {timeLabels(locale)[watched.preferredTime || 'flexible']}
                            </span>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-gold/10 border border-gold/25 flex items-start gap-2.5">
                          <CheckCircle2 size={17} className="text-[#7A5C12] mt-0.5 shrink-0" aria-hidden="true" />
                          <p className={`text-[13px] text-[#3A332A] leading-snug font-medium ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                            {isRtl
                              ? 'بمجرد التأكيد، سيتواصل معك منسق الأكاديمية خلال 12 ساعة لتثبيت الموعد وإرسال رابط زووم.'
                              : locale === 'fr'
                                ? 'Après confirmation, un coordinateur vous contactera sous 12h avec votre lien Zoom.'
                                : 'Upon confirmation, our coordinator will reply within 12 hours with your Zoom link and scholar details.'}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Pinned Bottom Form Navigation Bar */}
                  {failure && <p role="alert" className="my-3 text-sm font-semibold text-red-800">{failure}</p>}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gold-muted/15">
                    {currentStep > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className={`pf-control rounded-full border border-gold-muted/35 bg-[#FDFAF3] text-midnight hover:border-gold hover:text-[#7A5C12] uppercase tracking-wider cursor-pointer ${
                          isRtl ? 'flex-row-reverse' : ''
                        } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                      >
                        {isRtl ? <ArrowRight size={15} aria-hidden="true" /> : <ArrowLeft size={15} aria-hidden="true" />}
                        <span>{t('btnBack')}</span>
                      </button>
                    ) : (
                      <div className={`hidden sm:flex items-center gap-2 text-[12px] text-[#4A4035] font-medium ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        <Users size={14} className="text-[#7A5C12]" aria-hidden="true" />
                        <span>
                          {isRtl ? 'خطوة 1 من 3 — سريع ومرن' : locale === 'fr' ? 'Étape 1 sur 3' : 'Step 1 of 3 — Takes 60 seconds'}
                        </span>
                      </div>
                    )}

                    {currentStep < 3 ? (
                      <button
                        key="book-next-btn"
                        type="button"
                        onClick={handleNextStep}
                        className={`btn-gold pf-control w-full sm:w-auto justify-center rounded-full uppercase tracking-wider font-bold cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ${
                          isRtl ? 'font-cairo' : 'font-dm'
                        }`}
                      >
                        <span>{t('btnNext')}</span>
                        {isRtl ? <ArrowLeft size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
                      </button>
                    ) : (
                      <button
                        key="book-submit-btn"
                        type="submit"
                        disabled={isSubmitting}
                        className={`btn-gold pf-control rounded-full uppercase tracking-wider font-bold cursor-pointer disabled:opacity-60 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ${
                          isRtl ? 'font-cairo' : 'font-dm'
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                            <span>{isRtl ? 'جاري الإرسال...' : 'Scheduling...'}</span>
                          </>
                        ) : (
                          <>
                            <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0" />
                            <span>{t('btnSubmit')}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
