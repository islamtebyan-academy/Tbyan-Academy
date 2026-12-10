'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Check, ArrowLeft, ArrowRight, Loader2, ShieldCheck, GraduationCap, Clock } from 'lucide-react';
import { detectCountry, DEFAULT_COUNTRY } from '@/lib/countries';
import { getThankYouPath, markAssessmentFormSubmitted } from '@/lib/gtag';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

const formSchema = z.object({
  program: z.enum(['quran', 'arabic', 'islamic']),
  frequency: z.enum(['1x', '2x', '3x']),
  duration: z.enum(['30min', '45min', '60min']),
  timezone: z.string().min(1, 'Timezone is required'),
  genderPreference: z.enum(['any', 'male', 'female']),
  studentName: z.string().min(2, 'Name must be at least 2 characters'),
  studentEmail: z.string().email('Please enter a valid email address'),
  studentAge: z.enum(['child', 'teen', 'adult']),
  studentGoals: z.string().min(10, 'Please write a brief summary (min 10 characters)'),
  whatsapp: z.string().min(5, 'WhatsApp number is required'),
  country: z.string().min(1, 'Country is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function BookPageClient() {
  const t = useTranslations('Booking');
  const locale = useLocale();
  const router = useRouter();
  const isRtl = locale === 'ar';

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [country, setCountry] = useState(DEFAULT_COUNTRY);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      program: 'quran',
      frequency: '2x',
      duration: '45min',
      timezone: 'UTC',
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
        if (tz) setValue('timezone', tz);
      } catch {
        // Fallback to UTC
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [setValue]);

  const selectedProgram = watch('program');
  const selectedFrequency = watch('frequency');
  const selectedDuration = watch('duration');
  const selectedGender = watch('genderPreference');
  const selectedAge = watch('studentAge');

  const handleNextStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    if (currentStep === 1) fieldsToValidate = ['program'];
    if (currentStep === 2) fieldsToValidate = ['frequency', 'duration'];
    if (currentStep === 3) fieldsToValidate = ['timezone', 'genderPreference'];
    if (currentStep === 4) fieldsToValidate = ['studentName', 'studentEmail', 'studentAge', 'studentGoals', 'whatsapp', 'country'];

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        markAssessmentFormSubmitted({ source: 'book_page', track: data.program });
        setIsSuccess(true);
        router.push(getThankYouPath(locale));
      } else {
        console.error('Booking submission failed');
      }
    } catch (err) {
      console.error('Error submitting booking:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { number: 1, title: isRtl ? 'المسار' : locale === 'fr' ? 'Cursus' : 'Track' },
    { number: 2, title: isRtl ? 'الجدول' : locale === 'fr' ? 'Rythme' : 'Pace' },
    { number: 3, title: isRtl ? 'التفضيل' : locale === 'fr' ? 'Préférence' : 'Scholar' },
    { number: 4, title: isRtl ? 'البيانات' : locale === 'fr' ? 'Profil' : 'Profile' },
    { number: 5, title: isRtl ? 'التأكيد' : locale === 'fr' ? 'Confirmer' : 'Confirm' },
  ];

  const programOptions = [
    {
      id: 'quran' as const,
      title: isRtl ? 'القرآن الكريم والتجويد' : locale === 'fr' ? 'Coran & Tajwid' : 'Quran & Tajweed',
      desc: isRtl ? 'تصحيح التلاوة والحفظ بالسند المتصل.' : locale === 'fr' ? 'Récitation et mémorisation sous Isnad.' : 'Certified Ijaza scholars & live recitation.',
    },
    {
      id: 'arabic' as const,
      title: isRtl ? 'اللغة العربية الفصحى' : locale === 'fr' ? 'Arabe Classique' : 'Classical Arabic',
      desc: isRtl ? 'النحو والصرف والقراءة والبيان.' : locale === 'fr' ? 'Grammaire, lecture et éloquence.' : 'Grammar, reading fluency, and eloquence.',
    },
    {
      id: 'islamic' as const,
      title: isRtl ? 'العلوم الشرعية' : locale === 'fr' ? 'Sciences Islamiques' : 'Islamic Studies',
      desc: isRtl ? 'الفقه والعقيدة والتفسير والسيرة.' : locale === 'fr' ? 'Fiqh, Aqida, Tafsir et Sira.' : 'Fiqh, Aqidah, Tafsir, and Seerah.',
    },
  ];

  const inputClass = `w-full bg-[#FDFAF3] border border-gold-muted/25 text-midnight pf-field rounded-xl focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all duration-200 placeholder:text-[#4A4035] ${isRtl ? 'font-noto' : 'font-dm'}`;
  const labelClass = `block pf-type-label font-semibold text-[#3A332A] mb-2 ${isRtl ? 'font-cairo' : 'font-dm'}`;

  return (
    <section className="bg-[#FDFAF3] min-h-screen pt-28 lg:pt-32 pb-16 lg:pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDFAF3] to-[#F2ECD8] pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10">
        {/* Header Title */}
        <motion.div
          className="text-center mb-10"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={fadeInUp} className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {isRtl ? 'جلسة تقييم مجانية' : locale === 'fr' ? 'Évaluation Gratuite' : 'COMPLIMENTARY ASSESSMENT'}
          </motion.span>
          <motion.h1 variants={fadeInUp} className={`pf-type-h1 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {t('title')}
          </motion.h1>
          <motion.p variants={fadeInUp} className={`text-[14px] md:text-[15px] max-w-2xl mx-auto text-[#3A332A] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {t('subtitle')}
          </motion.p>
        </motion.div>

        {/* Two-column desktop framing (12% margins preserved across 1024-2210px) */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Institutional Overview Sidebar */}
          <motion.aside variants={fadeInUp} className="lg:col-span-4 bg-[#091521] border border-gold-hi/30 rounded-3xl p-6 lg:p-7 text-parchment shadow-xl relative overflow-hidden text-start">
            <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted via-gold-hi to-gold-muted" aria-hidden="true" />
            <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-[#D4A843]/12 blur-2xl animate-soft-pulse pointer-events-none" aria-hidden="true" />
            <div className="relative z-10">
            <h2 className={`pf-type-h3 text-[#D4A843] font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {isRtl ? 'ماذا تتضمن الجلسة؟' : locale === 'fr' ? 'Ce qui est inclus' : 'What Is Included'}
            </h2>
            <p className={`pf-type-body text-parchment mb-6 ${isRtl ? 'font-noto' : 'font-lora'}`}>
              {isRtl
                ? 'جلسة تشخيصية مجانية بالكامل لتقييم مستواك ووضع خطة واضحة.'
                : locale === 'fr'
                  ? 'Un bilan gratuit en direct pour définir votre plan de cours.'
                  : 'A complimentary 1-on-1 diagnostic to map your study plan.'}
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#D4A843] shrink-0 mt-1" aria-hidden="true" />
                <span className="pf-type-body text-parchment">
                  {isRtl ? 'تقييم مباشر مع معلم أزهري مجاز' : locale === 'fr' ? 'Rencontre avec un savant d\'Al-Azhar' : 'Live session with an Azhari scholar'}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4A843] shrink-0 mt-1" aria-hidden="true" />
                <span className="pf-type-body text-parchment">
                  {isRtl ? 'تأكيد الموعد عبر واتساب خلال 12 ساعة' : locale === 'fr' ? 'Confirmation WhatsApp sous 12h' : 'Schedule confirmed within 12 hours'}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#D4A843] shrink-0 mt-1" aria-hidden="true" />
                <span className="pf-type-body text-parchment">
                  {isRtl ? 'بدون بطاقة بنكية أو أي التزام مسبق' : locale === 'fr' ? 'Sans carte bancaire ni engagement' : 'No card required and zero obligation'}
                </span>
              </li>
            </ul>
            </div>
          </motion.aside>

          {/* Main Interactive 5-Step Wizard */}
          <motion.div variants={fadeInUp} className="lg:col-span-8">
            {/* Step Indicators */}
            <div className="flex items-center justify-between mb-8 relative px-2">
              <div className="absolute top-4 left-4 right-4 h-[1.5px] bg-gold-muted/20 z-0" aria-hidden="true" />

              {steps.map((s) => {
                const isActive = currentStep === s.number;
                const isCompleted = currentStep > s.number;

                const circleClass = isActive
                  ? 'bg-[#091521] text-[#D4A843] border border-gold font-bold shadow-md'
                  : isCompleted
                    ? 'bg-[#7A5C12] text-white border border-[#7A5C12] font-semibold'
                    : 'bg-white border border-gold-muted/30 text-[#4A4035] font-semibold';

                return (
                  <div key={s.number} className="flex flex-col items-center z-10 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center pf-type-caption transition-all duration-300 ${circleClass}`}>
                      {isCompleted ? <Check size={14} aria-hidden="true" /> : s.number}
                    </div>
                    <span
                      className={`hidden sm:block pf-type-micro mt-2 font-bold text-center ${
                        isActive ? 'text-[#7A5C12]' : isCompleted ? 'text-midnight' : 'text-[#4A4035]'
                      } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                    >
                      {s.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Form Container Card */}
            <div className="bg-white border border-gold-muted/20 rounded-[2rem] p-6 lg:p-8 shadow-[0_30px_70px_rgba(139,115,85,0.12)] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20" aria-hidden="true" />
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-[url('/logo-new.webp')] bg-contain bg-no-repeat opacity-[0.02] pointer-events-none z-0" aria-hidden="true" />

              {isSuccess ? (
                <div className="text-center py-12 flex flex-col items-center relative z-10 animate-fade-in">
                  <div className="w-16 h-16 bg-gold/15 border border-gold rounded-full flex items-center justify-center text-[#7A5C12] mb-6">
                    <Check size={28} aria-hidden="true" />
                  </div>
                  <h2 className={`pf-type-h2 text-midnight font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {t('successTitle')}
                  </h2>
                  <p className={`pf-type-body pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                    {t('successDesc')}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                  <AnimatePresence mode="wait">
                  {/* STEP 1: Program Selection */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: isRtl ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtl ? 16 : -16 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6 text-start"
                    >
                      <h2 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {t('step1')}
                      </h2>

                      <div className="grid grid-cols-1 gap-4">
                        {programOptions.map((item) => {
                          const active = selectedProgram === item.id;
                          return (
                            <label
                              key={item.id}
                              className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                                active
                                  ? 'bg-[#091521] border-gold text-parchment shadow-lg'
                                  : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold hover:bg-white'
                              }`}
                            >
                              <input
                                type="radio"
                                name="program"
                                value={item.id}
                                checked={active}
                                onChange={() => setValue('program', item.id)}
                                className="sr-only m-0"
                              />
                              <div className={`w-5 h-5 rounded-full border flex items-center justify-center mt-1 shrink-0 ${active ? 'border-gold bg-gold/20' : 'border-gold-muted/40 bg-white'}`}>
                                {active && <div className="w-2.5 h-2.5 rounded-full bg-[#D4A843]" />}
                              </div>
                              <div>
                                <p className={`font-bold pf-type-body ${active ? 'text-[#D4A843]' : 'text-midnight'}`}>
                                  {item.title}
                                </p>
                                <p className={`pf-type-caption mt-1 ${active ? 'text-parchment' : 'text-[#3A332A]'}`}>
                                  {item.desc}
                                </p>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Frequency & Duration */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: isRtl ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtl ? 16 : -16 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-8 text-start"
                    >
                      <div>
                        <h2 className={`pf-type-h3 font-bold text-midnight mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {t('frequency')}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {([
                            { id: '1x', label: isRtl ? 'حصة / أسبوع' : '1x / week' },
                            { id: '2x', label: isRtl ? 'حصتان / أسبوع' : '2x / week' },
                            { id: '3x', label: isRtl ? '3 حصص / أسبوع' : '3x / week' },
                          ] as const).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setValue('frequency', item.id)}
                              className={`pf-control rounded-xl border transition-all duration-200 cursor-pointer ${
                                selectedFrequency === item.id
                                  ? 'bg-[#091521] border-gold text-[#D4A843] shadow-md'
                                  : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className={`pf-type-h3 font-bold text-midnight mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {t('duration')}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {([
                            { id: '30min', label: isRtl ? '30 دقيقة' : '30 mins' },
                            { id: '45min', label: isRtl ? '45 دقيقة' : '45 mins' },
                            { id: '60min', label: isRtl ? '60 دقيقة' : '60 mins' },
                          ] as const).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setValue('duration', item.id)}
                              className={`pf-control rounded-xl border transition-all duration-200 cursor-pointer ${
                                selectedDuration === item.id
                                  ? 'bg-[#091521] border-gold text-[#D4A843] shadow-md'
                                  : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Scheduling & Preferences */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: isRtl ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtl ? 16 : -16 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6 text-start"
                    >
                      <h2 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {t('step3')}
                      </h2>

                      <div>
                        <label htmlFor="book-timezone" className={labelClass}>
                          {t('timeZone')}
                        </label>
                        <input
                          id="book-timezone"
                          type="text"
                          {...register('timezone')}
                          className={inputClass}
                        />
                        {errors.timezone && (
                          <p className="text-[#B91C1C] pf-type-caption mt-2 font-semibold">{errors.timezone.message}</p>
                        )}
                      </div>

                      <div>
                        <span className={labelClass}>{t('preferredGender')}</span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {([
                            { id: 'any', label: t('genderAny') },
                            { id: 'male', label: t('genderMale') },
                            { id: 'female', label: t('genderFemale') },
                          ] as const).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setValue('genderPreference', item.id)}
                              className={`pf-control rounded-xl border transition-all duration-200 cursor-pointer ${
                                selectedGender === item.id
                                  ? 'bg-[#091521] border-gold text-[#D4A843] shadow-md'
                                  : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: Student Profile */}
                  {currentStep === 4 && (
                    <motion.div
                      key="step-4"
                      initial={{ opacity: 0, x: isRtl ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtl ? 16 : -16 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6 text-start"
                    >
                      <h2 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {t('step4')}
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="book-studentName" className={labelClass}>
                            {t('studentName')}
                          </label>
                          <input
                            id="book-studentName"
                            type="text"
                            placeholder="Abdullah Al-Farsi"
                            {...register('studentName')}
                            className={inputClass}
                          />
                          {errors.studentName && (
                            <p className="text-[#B91C1C] pf-type-caption mt-2 font-semibold">{t('validationName')}</p>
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
                            <p className="text-[#B91C1C] pf-type-caption mt-2 font-semibold">{t('validationEmail')}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                        <div className="sm:col-span-2">
                          <span className={labelClass}>{t('countryLabel')}</span>
                          <div className={`flex items-center gap-2 bg-[#FDFAF3] border border-gold-muted/25 py-3 px-4 rounded-xl min-h-12 ${isRtl ? 'font-noto' : 'font-dm'}`}>
                            <span className="pf-type-body leading-none" aria-hidden="true">{country.flag}</span>
                            <span className="pf-type-caption text-midnight font-medium truncate">{country.name}</span>
                          </div>
                          <input type="hidden" {...register('country')} />
                        </div>

                        <div className="sm:col-span-3">
                          <label htmlFor="book-whatsapp" className={labelClass}>
                            {t('whatsapp')}
                          </label>
                          <div className="flex items-center rounded-xl border border-gold-muted/25 bg-[#FDFAF3] overflow-hidden focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/15">
                            <span className={`px-3 py-3 bg-parchment/50 border-e border-gold-muted/15 pf-type-caption font-semibold text-[#3A332A] shrink-0 flex items-center gap-1 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              <span aria-hidden="true">{country.flag}</span>
                              <span>{country.dial}</span>
                            </span>
                            <input
                              type="tel"
                              id="book-whatsapp"
                              placeholder="5XXXXXXXX"
                              {...register('whatsapp')}
                              className={`flex-1 min-w-0 pf-field bg-transparent text-midnight border-0 focus:outline-none placeholder:text-[#4A4035] ${isRtl ? 'font-noto' : 'font-dm'}`}
                            />
                          </div>
                          {errors.whatsapp && (
                            <p className="text-[#B91C1C] pf-type-caption mt-2 font-semibold">{t('validationWhatsapp')}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className={labelClass}>{t('studentAge')}</span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {([
                            { id: 'child', label: t('ageChild') },
                            { id: 'teen', label: t('ageTeen') },
                            { id: 'adult', label: t('ageAdult') },
                          ] as const).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setValue('studentAge', item.id)}
                              className={`pf-control rounded-xl border transition-all duration-200 cursor-pointer ${
                                selectedAge === item.id
                                  ? 'bg-[#091521] border-gold text-[#D4A843] shadow-md'
                                  : 'bg-[#FDFAF3] border-gold-muted/25 text-midnight hover:border-gold'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="book-goals" className={labelClass}>
                          {t('studentGoals')}
                        </label>
                        <textarea
                          id="book-goals"
                          rows={1}
                          placeholder={t('goalsPlaceholder')}
                          {...register('studentGoals')}
                          className={`w-full bg-[#FDFAF3] border border-gold-muted/25 text-midnight pf-control-input h-14 max-h-14 rounded-xl focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all duration-200 placeholder:text-[#4A4035] resize-none ${isRtl ? 'font-noto' : 'font-dm'}`}
                        />
                        {errors.studentGoals && (
                          <p className="text-[#B91C1C] pf-type-caption mt-2 font-semibold">{t('validationGoals')}</p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 5: Review & Confirm */}
                  {currentStep === 5 && (
                    <motion.div
                      key="step-5"
                      initial={{ opacity: 0, x: isRtl ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtl ? 16 : -16 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6 text-start"
                    >
                      <h2 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {t('step5')}
                      </h2>

                      <div className="bg-[#FDFAF3] border border-gold-muted/20 rounded-2xl p-6 space-y-4 pf-type-body text-midnight">
                        <div className="flex justify-between gap-4 border-b border-gold-muted/15 pb-3">
                          <span className="text-[#4A4035]">{t('step1')}</span>
                          <span className="font-bold capitalize text-midnight">{watch('program')}</span>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-gold-muted/15 pb-3">
                          <span className="text-[#4A4035]">{t('frequency')} & {t('duration')}</span>
                          <span className="font-bold text-midnight">{watch('frequency')} • {watch('duration')}</span>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-gold-muted/15 pb-3">
                          <span className="text-[#4A4035]">{t('preferredGender')}</span>
                          <span className="font-bold capitalize text-midnight">{watch('genderPreference')}</span>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-gold-muted/15 pb-3">
                          <span className="text-[#4A4035]">{t('studentName')}</span>
                          <span className="font-bold text-midnight">{watch('studentName')}</span>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-gold-muted/15 pb-3">
                          <span className="text-[#4A4035]">{t('studentEmail')}</span>
                          <span className="font-bold text-midnight">{watch('studentEmail')}</span>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-gold-muted/15 pb-3">
                          <span className="text-[#4A4035]">{t('whatsapp')}</span>
                          <span className="font-bold text-midnight">{watch('whatsapp')}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-[#4A4035]">{t('countryLabel')}</span>
                          <span className="font-bold text-midnight">{watch('country')}</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-gold/10 border border-gold/25 flex items-start gap-3">
                        <ShieldCheck size={18} className="text-[#7A5C12] mt-1 shrink-0" aria-hidden="true" />
                        <p className="pf-type-body pf-measure text-[#3A332A] font-medium">
                          {isRtl
                            ? 'بمجرد التأكيد، سيتصل بك منسق الأكاديمية خلال 12 ساعة لتحديد موعد البدء وإرسال رابط زووم.'
                            : 'Upon confirmation, a coordinator will email you within 12 hours with your scholar, schedule, and Zoom link.'}
                        </p>
                      </div>
                    </motion.div>
                  )}
                  </AnimatePresence>

                  {/* Form Navigation Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gold-muted/15 mt-8">
                    {currentStep > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className={`pf-control rounded-full border border-gold-muted/35 bg-white text-midnight hover:border-gold hover:text-[#7A5C12] uppercase tracking-wider cursor-pointer ${
                          isRtl ? 'flex-row-reverse' : ''
                        }`}
                      >
                        {isRtl ? <ArrowRight size={16} aria-hidden="true" /> : <ArrowLeft size={16} aria-hidden="true" />}
                        <span>{t('btnBack')}</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {currentStep < 5 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="btn-gold pf-control rounded-full uppercase tracking-wider font-bold cursor-pointer"
                      >
                        <span>{t('btnNext')}</span>
                        {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-gold pf-control rounded-full uppercase tracking-wider font-bold cursor-pointer disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                            <span>{isRtl ? 'جاري الإرسال...' : 'Scheduling...'}</span>
                          </>
                        ) : (
                          <span>{t('btnSubmit')}</span>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
