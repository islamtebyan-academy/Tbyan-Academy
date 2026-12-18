'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import { useBooking } from './useBooking';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { motion, type Variants } from 'framer-motion';
import {
  ClipboardList,
  Video,
  Rocket,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Shield,
  GraduationCap,
} from 'lucide-react';
import {
  COUNTRIES,
  detectCountry,
  DEFAULT_COUNTRY,
  findCountryByValue,
  getCountryLabel,
  syncWhatsappWithCountryDial,
} from '@/lib/countries';
import { getThankYouPath, markAssessmentFormSubmitted } from '@/lib/gtag';

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 85, damping: 18 },
  },
};

export default function HowItWorks({
  whyTitleOverride,
  formTitleOverride,
  formSubtitleOverride,
  btnSubmitOverride,
}: {
  tagOverride?: string;
  whyTitleOverride?: string;
  formTitleOverride?: string;
  formSubtitleOverride?: string;
  btnSubmitOverride?: string;
}) {
  const locale = useLocale();
  const router = useRouter();
  const isRtl = locale === 'ar';

  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    gender: 'male',
    preferredTeacher: 'any',
    course: '',
    country: DEFAULT_COUNTRY.name,
    whatsapp: '',
    message: '',
  });
  const { failure, submitBooking } = useBooking(locale);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const detected = /^en[-_](US|GB|CA)$/i.test(navigator.language) ? DEFAULT_COUNTRY : detectCountry();
      setCountry(detected);
      setFormData((prev) => ({
        ...prev,
        country: detected.name,
      }));
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextCountry = findCountryByValue(e.target.value) || DEFAULT_COUNTRY;
    const prevDial = country.dial;
    setCountry(nextCountry);
    setFormData((prev) => ({
      ...prev,
      country: nextCountry.name,
      whatsapp: prev.whatsapp.trim() && prev.whatsapp.trim() !== prevDial
        ? syncWhatsappWithCountryDial(prev.whatsapp, prevDial, nextCountry.dial) : '',
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (await submitBooking(formData)) {
        markAssessmentFormSubmitted({
          source: 'home_assessment_form',
          track: formData.course || 'quran',
        });
        setIsSuccess(true);
        router.push(getThankYouPath(locale));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const content = {
    ar: {
      whyTitle: 'لماذا الحصة التجريبية؟',
      benefits: [
        { icon: <GraduationCap className="w-4 h-4" aria-hidden="true" />, text: 'تجربة حقيقية مع نخبة من المعلمين الأزهريين' },
        { icon: <ClipboardList className="w-4 h-4" aria-hidden="true" />, text: 'تقييم مستواك الحالي وخطة دراسية مخصصة' },
        { icon: <Shield className="w-4 h-4" aria-hidden="true" />, text: 'التعرف على المنهج الأكاديمي وأدوات التعلم' },
        { icon: <CheckCircle2 className="w-4 h-4" aria-hidden="true" />, text: 'تقييم ارتياحك قبل الاشتراك دون أي ضغوط' },
      ],
      stats: [
        { value: '+500', label: 'طالب نشط' },
        { value: '98%', label: 'نسبة الرضا' },
        { value: '24h', label: 'سرعة الاستجابة' },
      ],
      formTitle: 'احجز حصتك التجريبية المجانية',
      formSubtitle: 'أكمل البيانات وسيتواصل معك فريقنا خلال 24 ساعة.',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني',
      age: 'العمر',
      gender: 'جنس الطالب',
      male: 'ذكر',
      female: 'أنثى',
      preferredTeacher: 'تفضيل المعلم',
      any: 'الكل',
      course: 'اختر المقرر',
      countryLabel: 'الدولة',
      whatsapp: 'رقم الواتساب',
      message: 'رسالة إضافية',
      messagePlaceholder: 'هل لديك متطلبات أو أسئلة محددة؟',
      btnSubmit: 'تأكيد الحجز المجاني',
      courses: [
        { value: 'quran', label: 'القرآن والتجويد' },
        { value: 'fiqh', label: 'الفقه الإسلامي' },
        { value: 'arabic', label: 'النحو والصرف' },
        { value: 'aqidah', label: 'العقيدة الإسلامية' },
        { value: 'logic', label: 'علم المنطق' },
        { value: 'literature', label: 'الأدب والبلاغة' },
        { value: 'kids', label: 'برنامج الأطفال' },
      ],
      successTitle: 'تم تأكيد طلبك بنجاح!',
      successDesc: 'سيتواصل معك منسقنا الأكاديمي خلال 24 ساعة.',
    },
    en: {
      whyTitle: 'Why a Free Trial?',
      benefits: [
        { icon: <GraduationCap className="w-4 h-4" aria-hidden="true" />, text: 'Live session with certified Azhari scholars' },
        { icon: <ClipboardList className="w-4 h-4" aria-hidden="true" />, text: 'Assess your level with a tailored study plan' },
        { icon: <Shield className="w-4 h-4" aria-hidden="true" />, text: 'Experience our curriculum and modern tools' },
        { icon: <CheckCircle2 className="w-4 h-4" aria-hidden="true" />, text: 'Evaluate comfort before joining — zero pressure' },
      ],
      stats: [
        { value: '+500', label: 'Active Students' },
        { value: '98%', label: 'Satisfaction' },
        { value: '24h', label: 'Response Time' },
      ],
      formTitle: 'Book Your Free Trial',
      formSubtitle: 'Complete the form and our team will reply within 24 hours.',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      age: 'Age',
      gender: 'Student Gender',
      male: 'Male',
      female: 'Female',
      preferredTeacher: 'Preferred Teacher',
      any: 'Any',
      course: 'Select Course',
      countryLabel: 'Country',
      whatsapp: 'WhatsApp Number',
      message: 'Additional Message',
      messagePlaceholder: 'Any specific requirements or goals?',
      btnSubmit: 'Confirm Free Trial',
      courses: [
        { value: 'quran', label: 'Quran & Tajweed' },
        { value: 'fiqh', label: 'Islamic Jurisprudence' },
        { value: 'arabic', label: 'Arabic Grammar' },
        { value: 'aqidah', label: 'Islamic Creed' },
        { value: 'logic', label: 'Islamic Logic' },
        { value: 'literature', label: 'Literature & Rhetoric' },
        { value: 'kids', label: 'Kids Program' },
      ],
      successTitle: 'Booking Confirmed!',
      successDesc: 'Our academic coordinator will reach out within 24 hours.',
    },
    fr: {
      whyTitle: 'Pourquoi un Essai Gratuit ?',
      benefits: [
        { icon: <GraduationCap className="w-4 h-4" aria-hidden="true" />, text: 'Cours en direct avec des savants diplômés' },
        { icon: <ClipboardList className="w-4 h-4" aria-hidden="true" />, text: 'Évaluation du niveau et plan sur mesure' },
        { icon: <Shield className="w-4 h-4" aria-hidden="true" />, text: 'Découvrez le programme et les outils' },
        { icon: <CheckCircle2 className="w-4 h-4" aria-hidden="true" />, text: 'Testez sans aucun engagement préalable' },
      ],
      stats: [
        { value: '+500', label: 'Étudiants' },
        { value: '98%', label: 'Satisfaction' },
        { value: '24h', label: 'Réponse' },
      ],
      formTitle: 'Réservez Votre Essai Gratuit',
      formSubtitle: 'Remplissez le formulaire pour une réponse sous 24h.',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Adresse E-mail',
      age: 'Âge',
      gender: "Genre de l'élève",
      male: 'Homme',
      female: 'Femme',
      preferredTeacher: 'Enseignant Préféré',
      any: 'Tous',
      course: 'Choisir un Cours',
      countryLabel: 'Pays',
      whatsapp: 'Numéro WhatsApp',
      message: 'Message Supplémentaire',
      messagePlaceholder: 'Des exigences ou questions spécifiques ?',
      btnSubmit: 'Confirmer la Réservation',
      courses: [
        { value: 'quran', label: 'Coran & Tajwid' },
        { value: 'fiqh', label: 'Jurisprudence Islamique' },
        { value: 'arabic', label: 'Grammaire & Morphologie' },
        { value: 'aqidah', label: 'Dogme Islamique' },
        { value: 'logic', label: 'Logique Islamique' },
        { value: 'literature', label: 'Littérature & Rhétorique' },
        { value: 'kids', label: 'Programme Enfants' },
      ],
      successTitle: 'Réservation Confirmée !',
      successDesc: 'Notre coordinateur académique vous contactera sous 24 heures.',
    },
  };

  const activeContent = content[locale as keyof typeof content] || content.en;

  const steps = [
    { number: '01', icon: <ClipboardList className="w-5 h-5" aria-hidden="true" />, title: isRtl ? 'سجل بياناتك' : locale === 'fr' ? 'Inscrivez-vous' : 'Fill the Form' },
    { number: '02', icon: <Video className="w-5 h-5" aria-hidden="true" />, title: isRtl ? 'تعرف على معلمك' : locale === 'fr' ? 'Rencontrez le savant' : 'Meet Your Scholar' },
    { number: '03', icon: <Rocket className="w-5 h-5" aria-hidden="true" />, title: isRtl ? 'ابدأ رحلتك' : locale === 'fr' ? 'Commencez' : 'Begin Learning' },
  ];

  const inputClass = `w-full h-9 bg-white border border-gold-muted/25 text-midnight px-3 rounded-xl text-[13px] focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all duration-200 placeholder:text-[#4A4035]/60 ${isRtl ? 'font-noto' : 'font-dm'}`;
  const labelClass = `block text-[11px] font-bold uppercase tracking-wider text-[#3A332A] mb-1 ${isRtl ? 'font-cairo' : 'font-dm'}`;

  return (
    <section className="bg-[#091521] py-12 lg:py-16 relative z-10 border-b border-gold-muted/15 overflow-hidden text-parchment">
      <div className="absolute inset-0 bg-gradient-to-b from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:60px_60px] opacity-[0.04] pointer-events-none" aria-hidden="true" />
      <MotionLoop
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 w-[420px] h-[300px] rounded-full bg-[#D4A843]/[0.08] blur-[120px] animate-soft-pulse pointer-events-none"
      />

      <div className="pf-wrap relative z-10">
        {/* ═══ Top: 3-Step Mini Process ═══ */}
        <motion.div
          className="mb-6 sm:mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={containerVariants}
        >
          <motion.div className="text-center mb-5 sm:mb-8" variants={itemVariants}>
            <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-2 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {isRtl ? 'كيف يعمل النظام' : locale === 'fr' ? 'COMMENT ÇA MARCHE' : 'HOW IT WORKS'}
            </span>
            <h2 className={`pf-type-h2 text-parchment font-bold max-w-2xl mx-auto ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {isRtl ? 'ابدأ في ثلاث خطوات بسيطة' : locale === 'fr' ? 'Trois Étapes Simples' : 'Three Simple Steps'}
            </h2>
          </motion.div>

          <div className="grid grid-cols-3 gap-2 sm:gap-5 relative max-w-4xl mx-auto">
            <div className="hidden sm:block absolute top-6 left-[15%] right-[15%] z-0" aria-hidden="true">
              <MotionLoop className="w-full h-[2px] bg-gradient-to-r from-gold/15 via-gold-hi to-gold/15 shadow-[0_0_8px_rgba(212,175,55,0.5)] rounded-full animate-pulse" />
            </div>
            {steps.map((step, idx) => (
              <motion.div key={idx} className="text-center relative z-10 group" variants={itemVariants}>
                <div className="relative w-9 h-9 sm:w-12 sm:h-12 mx-auto rounded-xl sm:rounded-2xl bg-white border border-gold-muted/25 shadow-[0_6px_24px_rgba(139,115,85,0.16)] flex items-center justify-center text-[#7A5C12] mb-2 sm:mb-2.5 max-sm:[&>svg]:w-4 max-sm:[&>svg]:h-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                  {step.icon}
                  <span className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 bg-[#D4A843] text-[#091521] text-[9px] sm:text-[11px] font-bold rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                <h3 className={`text-[13px] sm:text-[17px] max-sm:leading-snug text-parchment font-bold ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {step.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ═══ Bottom: Balanced Single-Screen Split Form (wraps both columns in one form) ═══ */}
        <form onSubmit={handleSubmit}>
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={containerVariants}
          >
            {/* LEFT: Why + Benefits + Stats + Dedicated Notes/Goals Glass Card */}
            <motion.div className={`order-2 lg:col-span-1 flex flex-col justify-between gap-4 ${isRtl ? 'lg:order-2' : 'lg:order-1'}`} variants={itemVariants}>
              <div>
                <h3 className={`pf-type-h2 text-parchment font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {whyTitleOverride || activeContent.whyTitle}
                </h3>

                {/* Benefits list — compact translucent glass cards */}
                <div className="space-y-2.5 mb-4">
                  {activeContent.benefits.map((benefit, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: isRtl ? 16 : -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.45, delay: 0.08 + idx * 0.07 }}
                      className="group flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] backdrop-blur-lg border border-[#D4A843]/25 hover:border-[#D4A843]/65 hover:bg-white/[0.1] hover:-translate-y-0.5 transition-all duration-300 text-parchment"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#D4A843]/15 border border-[#D4A843]/30 flex items-center justify-center text-[#D4A843] shrink-0 transition-transform duration-300 group-hover:scale-110">
                        {benefit.icon}
                      </div>
                      <span className={`text-[14px] text-[#F2ECD8]/95 leading-snug font-normal ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {benefit.text}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Stats bar — frosted glass accent */}
                <div className="grid grid-cols-3 gap-3 p-3.5 rounded-2xl glass-dark-card border border-[#D4A843]/30 text-parchment relative overflow-hidden shadow-md">
                  {activeContent.stats.map((stat, idx) => (
                    <div key={idx} className="text-center relative z-10">
                      <div className="text-lg font-bold text-[#D4A843] leading-none mb-1 font-cormorant">
                        {stat.value}
                      </div>
                      <div className={`text-[11px] uppercase tracking-wider text-[#F2ECD8]/80 font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dedicated Left-Side Card: Optional Study Goals / Additional Message + Al-Azhar Seal */}
              <div className="glass-dark-card border border-[#D4A843]/30 rounded-2xl p-4 hidden lg:flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="home-message"
                    className={`text-[12px] font-bold uppercase tracking-wider text-[#D4A843] ${isRtl ? 'font-cairo' : 'font-dm'}`}
                  >
                    {activeContent.message}
                  </label>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Image
                      fetchPriority="low"
                      src="/logo-new.webp"
                      alt=""
                      aria-hidden="true"
                      width={22}
                      height={22}
                      className="w-5 h-5 object-contain shrink-0"
                    />
                    <span className={`text-[11px] text-[#F2ECD8]/75 ${isRtl ? 'font-cairo' : 'font-dm italic'}`}>
                      {isRtl ? 'سند متصل بالأزهر' : locale === 'fr' ? 'Certifié Al-Azhar' : 'Al-Azhar Certified'}
                    </span>
                  </div>
                </div>
                <textarea
                  id="home-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={2}
                  placeholder={activeContent.messagePlaceholder}
                  className={`w-full bg-white/[0.08] border border-[#D4A843]/25 text-[#FDFAF3] px-3 py-2 rounded-xl text-[13px] focus:outline-none focus:border-[#D4A843] focus:bg-white/[0.12] transition-all duration-200 placeholder:text-[#F2ECD8]/55 resize-none ${isRtl ? 'font-cairo' : 'font-dm'}`}
                />
              </div>
            </motion.div>

            {/* RIGHT: Compact Single-Screen Booking Form */}
            <motion.div className={`order-1 lg:col-span-1 ${isRtl ? 'lg:order-1' : 'lg:order-2'} w-full flex`} variants={itemVariants}>
              <div className="w-full bg-white rounded-3xl border border-gold-muted/20 shadow-[0_20px_60px_rgba(0,0,0,0.28)] p-3.5 sm:p-5 relative overflow-hidden text-midnight flex flex-col justify-between">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20" aria-hidden="true" />

                {isSuccess ? (
                  <div className="text-center py-10 flex flex-col items-center my-auto">
                    <div className="w-14 h-14 bg-gold/15 border border-gold rounded-full flex items-center justify-center text-[#7A5C12] mb-4">
                      <CheckCircle2 size={24} aria-hidden="true" />
                    </div>
                    <h3 className={`pf-type-h3 text-midnight font-bold mb-2 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                      {activeContent.successTitle}
                    </h3>
                    <p className={`text-[14px] text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {activeContent.successDesc}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="mb-3.5">
                      <h3 className={`pf-type-h3 text-midnight font-bold mb-0.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                        {formTitleOverride || activeContent.formTitle}
                      </h3>
                      <p className={`text-[13px] text-[#4A4035] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {formSubtitleOverride || activeContent.formSubtitle}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {/* Row 1: First + Last Name */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                        <div>
                          <label htmlFor="home-firstName" className={labelClass}>{activeContent.firstName}</label>
                          <input
                            type="text"
                            id="home-firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder={locale === 'en' ? 'First name' : activeContent.firstName}
                            required
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="home-lastName" className={labelClass}>{activeContent.lastName}</label>
                          <input
                            type="text"
                            id="home-lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder={locale === 'en' ? 'Last name' : activeContent.lastName}
                            required
                            className={inputClass}
                          />
                        </div>
                      </div>

                      {/* Row 2: Email + Age */}
                      <div className="grid grid-cols-3 gap-2 sm:gap-2.5 max-sm:items-end">
                        <div className="col-span-2 max-sm:min-w-0">
                          <label htmlFor="home-email" className={labelClass}>{activeContent.email}</label>
                          <input
                            type="email"
                            id="home-email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="hello@example.com"
                            required
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="home-age" className={labelClass}>{activeContent.age}</label>
                          <input
                            type="number"
                            id="home-age"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            placeholder="25"
                            min="4"
                            max="99"
                            required
                            className={inputClass}
                          />
                        </div>
                      </div>

                      {/* Row 3: Student Gender — Full-width single row (50% / 50%) */}
                      <div>
                        <span className={labelClass}>{activeContent.gender}</span>
                        <div className="grid grid-cols-2 gap-2.5">
                          {(['male', 'female'] as const).map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setFormData({ ...formData, gender: g })}
                              className={`h-9 px-3 text-[13px] font-semibold rounded-xl border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                formData.gender === g
                                  ? 'bg-[#091521] text-parchment border-[#091521] shadow-sm'
                                  : 'bg-white text-[#3A332A] border-gold-muted/25 hover:border-gold'
                              }`}
                            >
                              {g === 'male' ? activeContent.male : activeContent.female}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Row 4: Preferred Teacher — Full-width single row underneath (3 equal buttons) */}
                      <div>
                        <span className={labelClass}>{activeContent.preferredTeacher}</span>
                        <div className="grid grid-cols-3 gap-2.5">
                          {(['any', 'male', 'female'] as const).map((tPref) => (
                            <button
                              key={tPref}
                              type="button"
                              onClick={() => setFormData({ ...formData, preferredTeacher: tPref })}
                              className={`h-9 px-3 text-[13px] font-semibold rounded-xl border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                formData.preferredTeacher === tPref
                                  ? 'bg-[#091521] text-parchment border-[#091521] shadow-sm'
                                  : 'bg-white text-[#3A332A] border-gold-muted/25 hover:border-gold'
                              }`}
                            >
                              {tPref === 'any' ? activeContent.any : tPref === 'male' ? activeContent.male : activeContent.female}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Row 5: Course */}
                      <div>
                        <label htmlFor="home-course" className={labelClass}>{activeContent.course}</label>
                        <select
                          id="home-course"
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          required
                          title={activeContent.course}
                          className={`${inputClass} cursor-pointer`}
                        >
                          <option value="" disabled>{activeContent.course}</option>
                          {activeContent.courses.map((c) => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                          ))}
                        </select>
                      </div>

                      {/* Row 6: Country (aligned h-9) + WhatsApp (aligned h-9) */}
                      <div className="grid grid-cols-5 gap-2 sm:gap-2.5 max-sm:items-end">
                        <div className="col-span-2 max-sm:min-w-0">
                          <label htmlFor="home-country" className={labelClass}>{activeContent.countryLabel}</label>
                          <select
                            id="home-country"
                            value={country.code}
                            onChange={handleCountryChange}
                            className={`${inputClass} cursor-pointer px-2`}
                          >
                            {COUNTRIES.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.flag} {getCountryLabel(c, locale)}
                              </option>
                            ))}
                          </select>
                          <input type="hidden" name="country" value={formData.country} />
                        </div>
                        <div className="col-span-3 max-sm:min-w-0">
                          <label htmlFor="home-whatsapp" className={labelClass}>{activeContent.whatsapp}</label>
                          <div className="h-9 flex items-center rounded-xl border border-gold-muted/25 bg-white overflow-hidden focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/15">
                            <span className={`h-full px-2.5 bg-parchment/45 border-e border-gold-muted/20 text-[12px] font-semibold text-[#3A332A] shrink-0 flex items-center gap-1 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              <span aria-hidden="true">{country.flag}</span>
                            </span>
                            <input
                              type="tel" dir="ltr" autoComplete="tel"
                              id="home-whatsapp"
                              name="whatsapp"
                              value={formData.whatsapp}
                              onChange={handleChange}
                              placeholder={country.dial}
                              title={activeContent.whatsapp}
                              className={`flex-1 min-w-0 h-full px-2.5 bg-transparent text-midnight text-[13px] border-0 focus:outline-none placeholder:text-[#4A4035]/60 ${isRtl ? 'font-noto' : 'font-dm'}`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Mobile: optional message before the submit button */}
                      <div className="lg:hidden">
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-1">
                          <label htmlFor="home-message-mobile" className={`${labelClass} mb-0`}>{activeContent.message}</label>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <Image fetchPriority="low" src="/logo-new.webp" alt="" aria-hidden="true" width={22} height={22} className="w-4 h-4 object-contain shrink-0" />
                            <span className={`text-[10px] text-[#7A5C12] ${isRtl ? 'font-cairo' : 'font-dm italic'}`}>
                              {isRtl ? 'سند متصل بالأزهر' : locale === 'fr' ? 'Certifié Al-Azhar' : 'Al-Azhar Certified'}
                            </span>
                          </div>
                        </div>
                        <textarea
                          id="home-message-mobile"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={2}
                          placeholder={activeContent.messagePlaceholder}
                          className={`w-full bg-white border border-gold-muted/25 text-midnight px-3 py-2 rounded-xl text-[13px] focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all duration-200 placeholder:text-[#4A4035]/60 resize-none ${isRtl ? 'font-cairo' : 'font-dm'}`}
                        />
                      </div>

                      {failure && <p role="alert" className="my-3 text-sm font-semibold text-red-800">{failure}</p>}
                  {/* Submit */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-gold h-10 px-5 rounded-xl text-[13px] uppercase tracking-wider font-bold cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 disabled:opacity-60 inline-flex items-center justify-center gap-2 mt-1.5"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                            <span>{isRtl ? 'جاري الإرسال...' : 'Submitting...'}</span>
                          </>
                        ) : (
                          <>
                            <span>{btnSubmitOverride || activeContent.btnSubmit}</span>
                            {isRtl ? <ArrowLeft className="w-4 h-4" aria-hidden="true" /> : <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </form>
      </div>
    </section>
  );
}
