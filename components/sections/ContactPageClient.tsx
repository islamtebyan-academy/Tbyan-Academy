'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import { useBooking } from './useBooking';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from '@/components/ui/PublicLink';
import { useLocale } from 'next-intl';
import { motion, type Variants } from 'framer-motion';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
  Check,
  ArrowRight,
  ArrowLeft,
  Copy,
  MessageCircle,
  Clock,
  GraduationCap,
  Users,
} from 'lucide-react';
import ParallaxBackground from '@/components/ui/ParallaxBackground';
import {
  COUNTRIES,
  detectCountry,
  DEFAULT_COUNTRY,
  findCountryByValue,
  getCountryLabel,
  syncWhatsappWithCountryDial,
} from '@/lib/countries';
import { getThankYouPath, gtag_report_conversion, markAssessmentFormSubmitted } from '@/lib/gtag';
import { SUPPORT_EMAIL, localePath } from '@/lib/seo';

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

const bookingContactSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  age: z.string().min(1, 'Age is required'),
  gender: z.enum(['male', 'female']),
  preferredTeacher: z.enum(['any', 'male', 'female']),
  course: z.string().min(1, 'Please select a course'),
  country: z.string().min(1),
  whatsapp: z.string().min(5, 'Valid WhatsApp number is required'),
  message: z.string().optional(),
});

type BookingContactData = z.infer<typeof bookingContactSchema>;

const content = {
  ar: {
    hero: {
      tag: 'بوابة التواصل والقبول الأكاديمي',
      title: 'تواصل معنا',
      subtitle: 'هل لديك أسئلة حول البرامج الدراسية أو أوقات الحصص أو معلمينا الأزهريين؟ أكمل طلبك وسيتواصل معك فريقنا على مدار الساعة.',
      verse: '﴿يا أيها الناس إنا خلقناكم من ذكر وأنثى وجعلناكم شعوبا وقبائل لتعارفوا﴾',
      verseCitation: 'سورة الحجرات: 13',
    },
    divisions: {
      tag: 'إدارة الفصول وشؤون الطلاب',
      title: 'أقسام التنسيق المباشر',
      subtitle: 'اختر القسم المعني باستفسارك للتواصل الفوري والمتابعة المباشرة مع المنسق المسؤول.',
      items: [
        {
          title: 'مكتب القبول والتسجيل',
          desc: 'للطلاب الجدد وحجز التقييم واختيار المقررات.',
          btn: 'تواصل مع القبول',
          url: 'https://wa.me/201019281416?text=Admissions%20Inquiry',
        },
        {
          title: 'شؤون الطلاب والمتابعة',
          desc: 'لتنسيق الجداول وتجميد الاشتراك والتقارير.',
          btn: 'شؤون الطلاب',
          url: 'https://wa.me/201019281416?text=Student%20Affairs%20Inquiry',
        },
        {
          title: 'الدعم التقني والفصول',
          desc: 'لروابط زووم وإعدادات الصوت والمنصة.',
          btn: 'الدعم الفني',
          url: 'https://wa.me/201019281416?text=Technical%20Support',
        },
      ],
    },
    pipeline: {
      tag: 'رحلتك الدراسية',
      title: 'خطوات البدء الأكاديمي',
      steps: [
        { number: '01', title: 'طلب الانضمام', desc: 'املأ الاستمارة ببياناتك وأهدافك.' },
        { number: '02', title: 'التنسيق الفوري', desc: 'نتواصل عبر واتساب لتحديد الموعد.' },
        { number: '03', title: 'التقييم المجاني', desc: 'جلسة تشخيصية مع معلم أزهري.' },
        { number: '04', title: 'اعتماد الجدول', desc: 'تثبيت المواعيد وبدء الدراسة.' },
      ],
    },
    info: {
      whatsapp: {
        title: 'واتساب الأعمال الرسمي',
        subtitle: 'دعم فوري لحجز التقييم وتعديل الجداول.',
        value: '+20 101 928 1416',
        btn: 'ابدأ الدردشة الآن',
        url: 'https://wa.me/201019281416',
      },
      email: {
        title: 'البريد الإلكتروني الرسمي',
        subtitle: 'للمراسلات الرسمية والشراكات العامة.',
        value: SUPPORT_EMAIL,
        btn: 'نسخ البريد الإلكتروني',
      },
      supportWhatsapp: {
        title: 'دعم المقررات والطلاب',
        subtitle: 'تنسيق الحصص والاختبارات الدورية.',
        value: '+20 101 928 1416',
        btn: 'تواصل مع الدعم',
        url: 'https://wa.me/201019281416?text=Support',
      },
      office: {
        title: 'المقر وساعات العمل',
        address: 'القاهرة، مصر',
        hours: 'متاحون أونلاين 24 ساعة وفق منطقتك الزمنية',
      },
    },
    form: {
      title: 'طلب الجلسة المجانية',
      subtitle: 'أكمل بيانات الطالب وسنرد لتنسيق الجلسة خلال 12 ساعة.',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني',
      age: 'العمر',
      gender: 'جنس الطالب',
      male: 'ذكر',
      female: 'أنثى',
      preferredTeacher: 'تفضيل المعلم',
      any: 'الكل',
      course: 'المقرر الدراسي المطلوب',
      countryLabel: 'الدولة',
      whatsapp: 'رقم الواتساب',
      message: 'رسالة إضافية / أهداف الدراسة',
      messagePlaceholder: 'اكتب مستواك الحالي وأهدافك الدراسية...',
      btnSubmit: 'تأكيد وإرسال الطلب',
      successTitle: 'تم إرسال طلبك بنجاح!',
      successDesc: 'سيتواصل معك منسق القبول خلال 12 ساعة لتأكيد موعد الجلسة ورابط زووم.',
      courses: [
        { value: 'quran', label: 'القرآن الكريم والتجويد' },
        { value: 'fiqh', label: 'الفقه الإسلامي' },
        { value: 'arabic', label: 'النحو والصرف واللغة العربية' },
        { value: 'aqidah', label: 'العقيدة الإسلامية والتوحيد' },
        { value: 'logic', label: 'علم المنطق والبحث' },
        { value: 'literature', label: 'الأدب والبلاغة الإسلامية' },
        { value: 'kids', label: 'برنامج التأسيس للأطفال' },
      ],
    },
    hub: {
      tag: 'استمارة التسجيل المباشرة',
      title: 'احجز تقييمك وتواصل معنا',
      subtitle: 'املأ الاستمارة أدناه لتنسيق جلستك التجريبية أو تواصل فورا عبر قنوات الدعم المباشرة.',
    },
    social: {
      title: 'مجتمعنا الأكاديمي',
      subtitle: 'تابع المحاضرات العامة والإصدارات العلمية عبر القنوات الرسمية.',
      ctaText: 'استكشف مناهجنا الدراسية ومدونتنا العلمية مباشرة',
      btnCourses: 'استكشاف البرامج',
      btnArticles: 'تصفح المقالات',
    },
  },
  en: {
    hero: {
      tag: 'ADMISSIONS & CONTACT PORTAL',
      title: 'Academic Advising',
      subtitle: 'Have questions about programs, schedules, or Al-Azhar faculty? Complete this form or message our team 24/7 for immediate assistance.',
      verse: '﴿يا أيها الناس إنا خلقناكم من ذكر وأنثى وجعلناكم شعوبا وقبائل لتعارفوا﴾',
      verseCitation: 'Surah Al-Hujurat: 13',
    },
    divisions: {
      tag: 'ACADEMIC ADMINISTRATION',
      title: 'Student Services Divisions',
      subtitle: 'Reach the right department directly for faster answers and specialized guidance.',
      items: [
        {
          title: 'Admissions & Enrollments',
          desc: 'New inquiries, free trials, and program matching.',
          btn: 'Admissions',
          url: 'https://wa.me/201019281416?text=Admissions%20Inquiry',
        },
        {
          title: 'Student Affairs & Care',
          desc: 'Schedule shifts, plan freezes, and progress logs.',
          btn: 'Student Care',
          url: 'https://wa.me/201019281416?text=Student%20Affairs%20Inquiry',
        },
        {
          title: 'Technical & Zoom Help',
          desc: 'Classroom Zoom links, audio, and portal support.',
          btn: 'Tech Support',
          url: 'https://wa.me/201019281416?text=Technical%20Support',
        },
      ],
    },
    pipeline: {
      tag: 'ONBOARDING PIPELINE',
      title: 'Steps to Begin Learning',
      steps: [
        { number: '01', title: 'Registration', desc: 'Share your goals and chosen track.' },
        { number: '02', title: 'Coordination', desc: 'We confirm your slot on WhatsApp.' },
        { number: '03', title: 'Free Diagnostic', desc: 'Live 1-on-1 level assessment.' },
        { number: '04', title: 'Syllabus Match', desc: 'Lock your weekly study schedule.' },
      ],
    },
    info: {
      whatsapp: {
        title: 'Official WhatsApp',
        subtitle: 'Instant chat for trials and scheduling.',
        value: '+20 101 928 1416',
        btn: 'Start Live Chat',
        url: 'https://wa.me/201019281416',
      },
      email: {
        title: 'Official Academy Email',
        subtitle: 'For inquiries and academic coordination.',
        value: SUPPORT_EMAIL,
        btn: 'Copy Email',
      },
      supportWhatsapp: {
        title: 'Academic Support',
        subtitle: 'Direct line for active class coordination.',
        value: '+20 101 928 1416',
        btn: 'Chat with Support',
        url: 'https://wa.me/201019281416?text=Support',
      },
      office: {
        title: 'Location & Hours',
        address: 'Cairo, Egypt',
        hours: 'Classes 24/7 · Scheduled to your local timezone',
      },
    },
    form: {
      title: 'Request Free Assessment',
      subtitle: 'Complete the student details and we will reply within 12 hours.',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      age: 'Age',
      gender: 'Student Gender',
      male: 'Male',
      female: 'Female',
      preferredTeacher: 'Teacher Preference',
      any: 'Any',
      course: 'Select Target Program',
      countryLabel: 'Country',
      whatsapp: 'WhatsApp Number',
      message: 'Additional Message / Goals',
      messagePlaceholder: 'Share your goals and current background...',
      btnSubmit: 'Send Request',
      successTitle: 'Request Received!',
      successDesc: 'An academic coordinator will contact you via WhatsApp or email within 12 hours with your Zoom link.',
      courses: [
        { value: 'quran', label: 'Quran & Tajweed (connected chain)' },
        { value: 'fiqh', label: 'Islamic Jurisprudence' },
        { value: 'arabic', label: 'Classical Arabic & Grammar' },
        { value: 'aqidah', label: 'Islamic Creed & Aqidah' },
        { value: 'logic', label: 'Islamic Logic (Mantiq)' },
        { value: 'literature', label: 'Rhetoric & Literature' },
        { value: 'kids', label: 'Custom Kids Foundation Program' },
      ],
    },
    hub: {
      tag: 'DIRECT ENROLLMENT HUB',
      title: 'Schedule & Connect Directly',
      subtitle: 'Complete the student application below for your free trial or message our coordinators directly.',
    },
    social: {
      title: 'Scholarly Community',
      subtitle: 'Follow lectures, scholarly articles, and announcements across our official channels.',
      ctaText: 'Explore our academic programs and knowledge blog directly',
      btnCourses: 'Explore Programs',
      btnArticles: 'Browse Articles',
    },
  },
  fr: {
    hero: {
      tag: 'ADMISSIONS & CONTACT',
      title: 'Contacter Nos Conseillers',
      subtitle: 'Des questions sur les cursus, horaires ou enseignants d\'Al-Azhar ? Remplissez le formulaire et notre équipe répond 24h/24.',
      verse: '﴿يا أيها الناس إنا خلقناكم من ذكر وأنثى وجعلناكم شعوبا وقبائل لتعارفوا﴾',
      verseCitation: 'Sourate Al-Hujurat : 13',
    },
    divisions: {
      tag: 'ADMINISTRATION',
      title: 'Services aux Étudiants',
      subtitle: 'Contactez directement le service adapté pour une réponse rapide.',
      items: [
        {
          title: 'Admissions & Essais',
          desc: 'Nouvelles inscriptions, bilans gratuits et choix.',
          btn: 'Contacter Admissions',
          url: 'https://wa.me/201019281416?text=Admissions%20Inquiry',
        },
        {
          title: 'Affaires Étudiantes',
          desc: 'Modifications d\'horaires, pauses et suivi.',
          btn: 'Affaires Étudiantes',
          url: 'https://wa.me/201019281416?text=Student%20Affairs%20Inquiry',
        },
        {
          title: 'Support Technique',
          desc: 'Aide liens Zoom, audio et espace étudiant.',
          btn: 'Support Technique',
          url: 'https://wa.me/201019281416?text=Technical%20Support',
        },
      ],
    },
    pipeline: {
      tag: 'PARCOURS D\'ENTRÉE',
      title: 'Étapes de Démarrage',
      steps: [
        { number: '01', title: 'Demande', desc: 'Indiquez vos objectifs et cursus.' },
        { number: '02', title: 'Coordination', desc: 'Confirmation rapide sur WhatsApp.' },
        { number: '03', title: 'Bilan Gratuit', desc: 'Évaluation en direct sur Zoom.' },
        { number: '04', title: 'Démarrage', desc: 'Planification de vos cours fixes.' },
      ],
    },
    info: {
      whatsapp: {
        title: 'WhatsApp Officiel',
        subtitle: 'Réponse rapide pour essais et horaires.',
        value: '+20 101 928 1416',
        btn: 'Ouvrir WhatsApp',
        url: 'https://wa.me/201019281416',
      },
      email: {
        title: 'E-mail Officiel',
        subtitle: 'Pour demandes générales et partenariats.',
        value: SUPPORT_EMAIL,
        btn: 'Copier l\'e-mail',
      },
      supportWhatsapp: {
        title: 'Support Académique',
        subtitle: 'Coordination directe des séances.',
        value: '+20 101 928 1416',
        btn: 'Contacter Support',
        url: 'https://wa.me/201019281416?text=Support',
      },
      office: {
        title: 'Bureau & Horaires',
        address: 'Le Caire, Égypte',
        hours: 'Cours 24h/24 · Adaptés à votre fuseau horaire',
      },
    },
    form: {
      title: 'Demander un Essai Gratuit',
      subtitle: 'Complétez le formulaire et nous vous répondons sous 12h.',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Adresse E-mail',
      age: 'Âge',
      gender: "Genre de l'élève",
      male: 'Homme',
      female: 'Femme',
      preferredTeacher: 'Enseignant Préféré',
      any: 'Tous',
      course: 'Choisir le Programme',
      countryLabel: 'Pays',
      whatsapp: 'Numéro WhatsApp',
      message: 'Message / Objectifs',
      messagePlaceholder: 'Précisez votre niveau et vos objectifs...',
      btnSubmit: 'Envoyer la Demande',
      successTitle: 'Demande Envoyée !',
      successDesc: 'Un coordinateur vous contactera sous 12 heures sur WhatsApp ou par e-mail avec votre lien Zoom.',
      courses: [
        { value: 'quran', label: 'Coran & Tajwid sous Isnad' },
        { value: 'fiqh', label: 'Jurisprudence Islamique' },
        { value: 'arabic', label: 'Arabe Classique & Grammaire' },
        { value: 'aqidah', label: 'Dogme Islamique' },
        { value: 'logic', label: 'Logique Islamique' },
        { value: 'literature', label: 'Rhétorique & Littérature' },
        { value: 'kids', label: 'Programme Enfants' },
      ],
    },
    hub: {
      tag: 'INSCRIPTION DIRECTE',
      title: 'Évaluation & Contact Direct',
      subtitle: 'Remplissez votre demande pour réserver votre essai gratuit ou joignez nos conseillers.',
    },
    social: {
      title: 'Communauté Académique',
      subtitle: 'Suivez nos conférences et publications sur nos réseaux officiels.',
      ctaText: 'Explorez directement nos programmes et articles',
      btnCourses: 'Voir les Programmes',
      btnArticles: 'Lire les Articles',
    },
  },
};

export default function ContactPageClient() {
  const locale = useLocale();
  const router = useRouter();
  const isRtl = locale === 'ar';
  const activeContent = content[locale as keyof typeof content] || content.en;

  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const { failure, submitBooking } = useBooking(locale);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors },
  } = useForm<BookingContactData>({
    resolver: zodResolver(bookingContactSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      age: '',
      gender: 'male',
      preferredTeacher: 'any',
      course: '',
      country: DEFAULT_COUNTRY.name,
      whatsapp: DEFAULT_COUNTRY.dial + ' ',
      message: '',
    },
  });

  const selectedGender = useWatch({ control, name: 'gender' });
  const selectedTeacher = useWatch({ control, name: 'preferredTeacher' });

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const detected = detectCountry();
      setCountry(detected);
      setValue('country', detected.name);
      setValue('whatsapp', detected.dial + ' ');
    });
    return () => window.cancelAnimationFrame(raf);
  }, [setValue]);

  const onSubmit = async (data: BookingContactData) => {
    setIsSubmitting(true);
    try {
      if (await submitBooking(data)) {
        markAssessmentFormSubmitted({ source: 'contact_page', track: data.course });
        setIsSuccess(true);
        router.push(getThankYouPath(locale));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCountrySelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextCountry = findCountryByValue(e.target.value) || DEFAULT_COUNTRY;
    const prevDial = country.dial;
    setCountry(nextCountry);
    setValue('country', nextCountry.name, { shouldValidate: true });
    setValue(
      'whatsapp',
      syncWhatsappWithCountryDial(getValues('whatsapp'), prevDial, nextCountry.dial),
    );
  };

  const inputClass = `w-full h-9 bg-[#FDFAF3] border border-gold-muted/25 text-midnight px-3 rounded-xl text-[13px] focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all duration-200 placeholder:text-[#4A4035]/60 ${isRtl ? 'font-noto' : 'font-dm'}`;
  const labelClass = `block text-[11px] font-bold uppercase tracking-wider text-[#3A332A] mb-1 ${isRtl ? 'font-cairo' : 'font-dm'}`;

  return (
    <article className="min-h-screen bg-ivory text-midnight overflow-x-clip">
      {/* ── SECTION 1: HERO HEADER (DARK WITH PARALLAX PHOTOGRAPHY & MOTION) ── */}
      <section className="relative min-h-[82vh] bg-[#091521] flex flex-col justify-center pt-32 pb-20 overflow-hidden border-b border-gold-hi/25">
        <ParallaxBackground src="/images/about-us-bg.webp" className="md:bg-[length:100%_100%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b162c]/82 via-[#0e1d3a]/68 to-[#091521]/92 pointer-events-none z-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:120px_120px] opacity-[0.04] filter invert pointer-events-none z-0" aria-hidden="true" />
        <MotionLoop className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[280px] rounded-full bg-[#D4A843]/[0.09] blur-[120px] animate-soft-pulse pointer-events-none z-0" aria-hidden="true" />

        <motion.div
          className="pf-wrap relative z-10 text-center flex flex-col justify-center items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={fadeInUp} className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.hero.tag}
          </motion.span>

          <motion.h1 variants={fadeInUp} className={`pf-type-h1 text-parchment max-w-3xl mx-auto mb-5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {activeContent.hero.title}
          </motion.h1>

          {/* Calligraphic Quranic Verse divider */}
          <motion.div variants={scaleIn} className="flex flex-col items-center justify-center my-4 max-w-2xl">
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-hi to-transparent mb-4" aria-hidden="true" />
            <div dir="rtl" className="text-[#D4A843] font-amiri pf-type-h3 mb-2 select-none font-bold">
              {activeContent.hero.verse}
            </div>
            <span className="pf-type-caption text-parchment uppercase tracking-wider font-semibold">
              {activeContent.hero.verseCitation}
            </span>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-hi to-transparent mt-4" aria-hidden="true" />
          </motion.div>

          <motion.p variants={fadeInUp} className={`text-[15px] md:text-[16px] leading-relaxed max-w-2xl mx-auto text-parchment/90 mt-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.hero.subtitle}
          </motion.p>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none" aria-hidden="true">
          <MotionLoop className="w-full h-full bg-gradient-to-r from-transparent via-gold-hi/55 via-white/75 via-gold-hi/55 to-transparent bg-[length:200%_100%] animate-gold-shimmer" />
        </div>
      </section>

      {/* ── SECTION 2: ADMISSIONS & COORDINATION DIVISIONS DIRECTORY (COMPACT CARDS + MOTION) ── */}
      <section id="admissions-directory" className="bg-[#FDFAF3] py-14 lg:py-16 relative z-10 border-b border-gold-muted/15">
        <motion.div
          className="pf-wrap text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.span variants={fadeInUp} className={`pf-type-micro uppercase tracking-widest text-[#7A5C12] font-bold mb-2.5 block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.divisions.tag}
          </motion.span>
          <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {activeContent.divisions.title}
          </motion.h2>
          <motion.p variants={fadeInUp} className={`text-[14px] md:text-[15px] max-w-2xl mx-auto text-[#3A332A] mb-10 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.divisions.subtitle}
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-start">
            {activeContent.divisions.items.map((divi, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-white border border-gold-muted/20 rounded-2xl p-4 shadow-sm hover:border-gold hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between gap-3.5 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0 transition-colors duration-300 group-hover:bg-[#091521] group-hover:text-[#D4A843]">
                      {idx === 0 ? <GraduationCap size={18} aria-hidden="true" /> : idx === 1 ? <Users size={18} aria-hidden="true" /> : <Clock size={18} aria-hidden="true" />}
                    </div>
                    <h3 className={`text-[15px] font-bold text-midnight leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {divi.title}
                    </h3>
                  </div>
                  <p className={`text-[13px] leading-snug text-[#4A4035] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {divi.desc}
                  </p>
                </div>
                <a
                  href={divi.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => gtag_report_conversion(divi.url)}
                  className={`w-full h-9 px-3.5 inline-flex items-center justify-center gap-2 text-[13px] font-semibold rounded-xl border border-[#7A5C12]/60 bg-white text-[#7A5C12] hover:bg-[#091521] hover:text-parchment hover:border-[#091521] transition-all duration-300 cursor-pointer ${isRtl ? 'font-cairo' : 'font-dm'}`}
                >
                  <span>{divi.btn}</span>
                  {isRtl ? <ArrowLeft size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── SECTION 3: ONBOARDING TIMELINE PIPELINE (DARK BLUE + GLASS + MOTION) ── */}
      <section className="bg-[#091521] py-14 lg:py-16 relative z-10 border-b border-gold-hi/15 text-parchment text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e1e38] via-[#122548] to-[#09152b] pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:60px_60px] opacity-[0.05] filter invert pointer-events-none" aria-hidden="true" />
        <MotionLoop className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[240px] rounded-full bg-[#D4A843]/[0.1] blur-[110px] animate-soft-pulse pointer-events-none" aria-hidden="true" />

        <motion.div
          className="pf-wrap relative z-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.span variants={fadeInUp} className={`pf-type-micro uppercase tracking-widest text-[#D4A843] font-bold mb-2.5 block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.pipeline.tag}
          </motion.span>
          <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-parchment font-bold mb-10 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {activeContent.pipeline.title}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-start">
            {activeContent.pipeline.steps.map((step, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="glass-dark-card border border-gold-hi/25 rounded-2xl p-4 relative overflow-hidden flex flex-col justify-between group hover:border-gold-hi/60 hover:-translate-y-1 transition-all duration-300 shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[#D4A843] text-[#091521] flex items-center justify-center font-bold text-[12px] shrink-0">
                      <span className="font-dm">{step.number}</span>
                    </div>
                    <h3 className={`text-[15px] font-bold text-parchment leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {step.title}
                    </h3>
                  </div>
                  <p className={`text-[13px] leading-snug text-parchment/85 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── SECTION 4: COMPACT CONTACT CHANNELS & SINGLE-SCREEN FORM (ZERO VOID) ── */}
      <section id="contact-form-section" className="bg-ivory py-14 lg:py-16 relative z-10 border-b border-gold-muted/15">
        <div className="pf-wrap">
          <motion.div
            className="text-center mb-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <motion.span variants={fadeInUp} className={`pf-type-micro uppercase tracking-widest text-[#7A5C12] font-bold mb-2.5 block ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {activeContent.hub.tag}
            </motion.span>
            <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {activeContent.hub.title}
            </motion.h2>
            <motion.p variants={fadeInUp} className={`text-[14px] md:text-[15px] max-w-2xl mx-auto text-[#3A332A] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {activeContent.hub.subtitle}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {/* Left Column: Compact Actionable Contact Cards (Icon beside Title, Value only, no verbose fluff) */}
            <motion.div variants={fadeInUp} className="lg:col-span-4 flex flex-col gap-3.5">
              {/* Location & Hours Card */}
              <div className="bg-[#091521] border border-gold-hi/35 rounded-2xl p-4 shadow-md text-parchment relative overflow-hidden text-start">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1c3258] via-[#122548] to-[#0a1731] pointer-events-none" aria-hidden="true" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#D4A843] text-[#091521] flex items-center justify-center shrink-0">
                      <MapPin size={16} aria-hidden="true" />
                    </div>
                    <h3 className={`text-[15px] font-bold text-[#D4A843] leading-snug ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {activeContent.info.office.title}
                    </h3>
                  </div>
                  <div className={`space-y-1 text-[13px] text-parchment/90 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    <p className="flex items-center gap-2">
                      <MapPin size={14} className="text-[#D4A843] shrink-0" aria-hidden="true" />
                      <span>{activeContent.info.office.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock size={14} className="text-[#D4A843] shrink-0" aria-hidden="true" />
                      <span>{activeContent.info.office.hours}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Official WhatsApp Card — Compact Icon+Title Row + Number + Action Button */}
              <div className="bg-white border border-gold-muted/20 rounded-2xl p-4 shadow-sm hover:border-gold hover:shadow-md transition-all duration-300 text-start">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] border border-[#065F46]/25 flex items-center justify-center text-[#065F46] shrink-0">
                    <Phone size={15} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className={`text-[14px] font-bold text-midnight leading-tight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {activeContent.info.whatsapp.title}
                    </h3>
                    <span className="text-[13px] font-semibold text-[#4A4035] font-dm select-all block mt-0.5" dir="ltr">
                      {activeContent.info.whatsapp.value}
                    </span>
                  </div>
                </div>
                <a
                  href={activeContent.info.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => gtag_report_conversion(activeContent.info.whatsapp.url)}
                  className={`w-full h-8 px-3 inline-flex items-center justify-center gap-2 text-[12.5px] font-semibold rounded-xl border border-[#065F46]/70 bg-white text-[#065F46] hover:bg-[#065F46] hover:text-white transition-all duration-300 cursor-pointer ${isRtl ? 'font-cairo' : 'font-dm'}`}
                >
                  <span>{activeContent.info.whatsapp.btn}</span>
                  {isRtl ? <ArrowLeft size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
                </a>
              </div>

              {/* Academic Support WhatsApp Card — Compact Icon+Title Row + Number + Action Button */}
              <div className="bg-white border border-gold-muted/20 rounded-2xl p-4 shadow-sm hover:border-gold hover:shadow-md transition-all duration-300 text-start">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] border border-[#065F46]/25 flex items-center justify-center text-[#065F46] shrink-0">
                    <MessageCircle size={15} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className={`text-[14px] font-bold text-midnight leading-tight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {activeContent.info.supportWhatsapp.title}
                    </h3>
                    <span className="text-[13px] font-semibold text-[#4A4035] font-dm select-all block mt-0.5" dir="ltr">
                      {activeContent.info.supportWhatsapp.value}
                    </span>
                  </div>
                </div>
                <a
                  href={activeContent.info.supportWhatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => gtag_report_conversion(activeContent.info.supportWhatsapp.url)}
                  className={`w-full h-8 px-3 inline-flex items-center justify-center gap-2 text-[12.5px] font-semibold rounded-xl border border-[#065F46]/70 bg-white text-[#065F46] hover:bg-[#065F46] hover:text-white transition-all duration-300 cursor-pointer ${isRtl ? 'font-cairo' : 'font-dm'}`}
                >
                  <span>{activeContent.info.supportWhatsapp.btn}</span>
                  {isRtl ? <ArrowLeft size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
                </a>
              </div>

              {/* Email Card — Compact Icon+Title Row + Email Address + Copy Button */}
              <div className="bg-white border border-gold-muted/20 rounded-2xl p-4 shadow-sm hover:border-gold hover:shadow-md transition-all duration-300 text-start">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/25 flex items-center justify-center text-[#7A5C12] shrink-0">
                    <Mail size={15} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className={`text-[14px] font-bold text-midnight leading-tight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {activeContent.info.email.title}
                    </h3>
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-[13px] font-semibold text-[#4A4035] hover:text-[#7A5C12] font-dm select-all block mt-0.5 truncate transition-colors"
                    >
                      {activeContent.info.email.value}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`w-full h-8 px-3 inline-flex items-center justify-center gap-2 text-[12.5px] font-semibold rounded-xl border border-[#7A5C12]/60 bg-white text-[#7A5C12] hover:bg-[#091521] hover:text-parchment hover:border-[#091521] transition-all duration-300 cursor-pointer ${isRtl ? 'font-cairo' : 'font-dm'}`}
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? (isRtl ? 'تم النسخ!' : 'Copied!') : activeContent.info.email.btn}</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Compact Single-Screen Assessment Form (Zero Bottom Void) */}
            <motion.div
              variants={fadeInUp}
              className="lg:col-span-8 bg-white border border-gold-muted/20 shadow-[0_18px_50px_rgba(139,115,85,0.1)] rounded-3xl p-5 lg:p-6 relative overflow-hidden text-start"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20" aria-hidden="true" />

              {isSuccess ? (
                <div className="text-center py-12 flex flex-col items-center">
                  <div className="w-14 h-14 bg-gold/15 border border-gold rounded-full flex items-center justify-center text-[#7A5C12] mb-5">
                    <Check size={24} aria-hidden="true" />
                  </div>
                  <h3 className={`pf-type-h3 font-bold text-midnight mb-2 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {activeContent.form.successTitle}
                  </h3>
                  <p className={`text-[14px] pf-measure text-[#3A332A] ${isRtl ? 'font-noto' : 'font-lora'}`}>
                    {activeContent.form.successDesc}
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <h3 className={`pf-type-h3 font-bold text-midnight mb-0.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                      {activeContent.form.title}
                    </h3>
                    <p className={`text-[13px] text-[#4A4035] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {activeContent.form.subtitle}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label htmlFor="contact-firstName" className={labelClass}>{activeContent.form.firstName}</label>
                        <input data-clarity-mask="true"
                          type="text"
                          id="contact-firstName"
                          {...register('firstName')}
                          placeholder={isRtl ? 'عبدالله' : 'Abdullah'}
                          className={inputClass}
                        />
                        {errors.firstName && (
                          <p className="text-[#B91C1C] text-[12px] mt-1 font-semibold font-dm">{errors.firstName.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-lastName" className={labelClass}>{activeContent.form.lastName}</label>
                        <input data-clarity-mask="true"
                          type="text"
                          id="contact-lastName"
                          {...register('lastName')}
                          placeholder={isRtl ? 'الفارسي' : 'Al-Farsi'}
                          className={inputClass}
                        />
                        {errors.lastName && (
                          <p className="text-[#B91C1C] text-[12px] mt-1 font-semibold font-dm">{errors.lastName.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="sm:col-span-2">
                        <label htmlFor="contact-email" className={labelClass}>{activeContent.form.email}</label>
                        <input data-clarity-mask="true"
                          type="email"
                          id="contact-email"
                          {...register('email')}
                          placeholder="hello@example.com"
                          className={inputClass}
                        />
                        {errors.email && (
                          <p className="text-[#B91C1C] text-[12px] mt-1 font-semibold font-dm">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-age" className={labelClass}>{activeContent.form.age}</label>
                        <input data-clarity-mask="true"
                          type="number"
                          id="contact-age"
                          {...register('age')}
                          placeholder="25"
                          min="4"
                          max="99"
                          className={inputClass}
                        />
                        {errors.age && (
                          <p className="text-[#B91C1C] text-[12px] mt-1 font-semibold font-dm">{errors.age.message}</p>
                        )}
                      </div>
                    </div>

                    <div data-clarity-mask="true" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <span className={labelClass}>{activeContent.form.gender}</span>
                        <div className="grid grid-cols-2 gap-2">
                          {(['male', 'female'] as const).map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setValue('gender', g)}
                              className={`h-9 px-3 text-[13px] font-semibold whitespace-nowrap rounded-xl border transition-all duration-200 cursor-pointer ${
                                selectedGender === g
                                  ? 'bg-[#091521] text-parchment border-[#091521] shadow-sm'
                                  : 'bg-white text-[#3A332A] border-gold-muted/25 hover:border-gold'
                              }`}
                            >
                              {g === 'male' ? activeContent.form.male : activeContent.form.female}
                            </button>
                          ))}
                        </div>
                        <input data-clarity-mask="true" type="hidden" {...register('gender')} />
                      </div>

                      <div>
                        <span className={labelClass}>{activeContent.form.preferredTeacher}</span>
                        <div className="grid grid-cols-3 gap-2">
                          {(['any', 'male', 'female'] as const).map((tPref) => (
                            <button
                              key={tPref}
                              type="button"
                              onClick={() => setValue('preferredTeacher', tPref)}
                              className={`h-9 px-2 text-[13px] font-semibold whitespace-nowrap rounded-xl border transition-all duration-200 cursor-pointer ${
                                selectedTeacher === tPref
                                  ? 'bg-[#091521] text-parchment border-[#091521] shadow-sm'
                                  : 'bg-white text-[#3A332A] border-gold-muted/25 hover:border-gold'
                              }`}
                            >
                              {tPref === 'any' ? activeContent.form.any : tPref === 'male' ? activeContent.form.male : activeContent.form.female}
                            </button>
                          ))}
                        </div>
                        <input data-clarity-mask="true" type="hidden" {...register('preferredTeacher')} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label htmlFor="contact-course" className={labelClass}>{activeContent.form.course}</label>
                        <select data-clarity-mask="true"
                          id="contact-course"
                          {...register('course')}
                          className={`${inputClass} cursor-pointer`}
                        >
                          <option value="" disabled>{activeContent.form.course}</option>
                          {activeContent.form.courses.map((c) => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                          ))}
                        </select>
                        {errors.course && (
                          <p className="text-[#B91C1C] text-[12px] mt-1 font-semibold font-dm">{errors.course.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-5 gap-2">
                        <div className="col-span-2">
                          <label htmlFor="contact-country" className={labelClass}>{activeContent.form.countryLabel}</label>
                          <select data-clarity-mask="true"
                            id="contact-country"
                            value={country.code}
                            onChange={handleCountrySelect}
                            className={`${inputClass} cursor-pointer px-2`}
                          >
                            {COUNTRIES.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.flag} {getCountryLabel(c, locale)}
                              </option>
                            ))}
                          </select>
                          <input data-clarity-mask="true" type="hidden" {...register('country')} />
                        </div>

                        <div className="col-span-3">
                          <label htmlFor="contact-whatsapp" className={labelClass}>{activeContent.form.whatsapp}</label>
                          <div className="h-9 flex items-center rounded-xl border border-gold-muted/25 bg-[#FDFAF3] overflow-hidden focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/15">
                            <span className={`h-full px-2 bg-parchment/50 border-e border-gold-muted/15 text-[12px] font-semibold text-[#3A332A] shrink-0 flex items-center gap-1 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                              <span data-clarity-mask="true" aria-hidden="true">{country.flag}</span>
                            </span>
                            <input data-clarity-mask="true"
                              type="tel" dir="ltr" autoComplete="tel"
                              id="contact-whatsapp"
                              {...register('whatsapp')}
                              placeholder={country.dial + " …"}
                              className={`flex-1 min-w-0 h-full px-2 bg-transparent text-midnight text-[13px] border-0 focus:outline-none placeholder:text-[#4A4035]/60 ${isRtl ? 'font-noto' : 'font-dm'}`}
                            />
                          </div>
                          {errors.whatsapp && (
                            <p className="text-[#B91C1C] text-[12px] mt-1 font-semibold font-dm">{errors.whatsapp.message}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className={labelClass}>{activeContent.form.message}</label>
                      <textarea data-clarity-mask="true"
                        id="contact-message"
                        rows={2}
                        {...register('message')}
                        placeholder={activeContent.form.messagePlaceholder}
                        className={`w-full bg-[#FDFAF3] border border-gold-muted/25 text-midnight px-3 py-2 rounded-xl text-[13px] focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 placeholder:text-[#4A4035]/60 resize-none ${isRtl ? 'font-noto' : 'font-dm'}`}
                      />
                    </div>

                    {failure && <p data-clarity-mask="true" role="alert" className="my-3 text-sm font-semibold text-red-800">{failure}</p>}
                  <div className="pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-gold h-10 px-5 whitespace-nowrap rounded-xl text-[13px] uppercase tracking-wider font-bold cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 disabled:opacity-60 inline-flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                            <span>{isRtl ? 'جاري الإرسال...' : 'Sending Request...'}</span>
                          </>
                        ) : (
                          <>
                            <span>{activeContent.form.btnSubmit}</span>
                            {isRtl ? <ArrowLeft className="w-4 h-4" aria-hidden="true" /> : <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 5: SOCIAL MEDIA LINKS ── */}
      <section className="bg-[#FDFAF3] py-14 relative z-10 text-center border-t border-gold-muted/15">
        <motion.div
          className="pf-wrap"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.h2 variants={fadeInUp} className={`pf-type-h2 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {activeContent.social.title}
          </motion.h2>
          <motion.p variants={fadeInUp} className={`text-[14px] md:text-[15px] max-w-2xl mx-auto text-[#3A332A] mb-7 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {activeContent.social.subtitle}
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-3.5">
            {[
              { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61590678633766' },
              { name: 'YouTube', url: 'https://www.youtube.com/@TebianIslam' },
              { name: 'TikTok', url: 'https://www.tiktok.com/@isalm_tebyan/' },
              { name: 'Instagram', url: 'https://www.instagram.com/islamtebyan/' },
              { name: 'WhatsApp', url: 'https://wa.me/201019281416' },
            ].map((plat) => (
              <a
                key={plat.name}
                href={plat.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={plat.url.includes('wa.me') ? () => gtag_report_conversion(plat.url) : undefined}
                className={`pf-control border border-gold-muted/35 text-midnight bg-white rounded-full font-bold transition-all duration-300 hover:bg-[#091521] hover:text-parchment hover:border-[#091521] shadow-sm cursor-pointer ${isRtl ? 'font-cairo' : 'font-dm'}`}
              >
                <span>{plat.name}</span>
              </a>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10 pt-7 border-t border-gold-muted/20 max-w-2xl mx-auto text-center">
            <h3 className={`pf-type-h3 font-bold text-midnight mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {activeContent.social.ctaText}
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-5">
              <Link
                href={localePath(locale, '/programs')}
                className={`btn-gold pf-control rounded-full font-bold transition-all duration-300 hover:scale-[1.03] ${isRtl ? 'font-cairo' : 'font-dm'}`}
              >
                <span>{activeContent.social.btnCourses}</span>
                {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
              </Link>
              <Link
                href={localePath(locale, '/blog')}
                className={`pf-control border border-[#7A5C12] bg-white text-[#7A5C12] hover:bg-[#091521] hover:text-parchment hover:border-[#091521] rounded-full font-bold transition-all duration-300 hover:scale-[1.03] ${isRtl ? 'font-cairo' : 'font-dm'}`}
              >
                <span>{activeContent.social.btnArticles}</span>
                {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </article>
  );
}
