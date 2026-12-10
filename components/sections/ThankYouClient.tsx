'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { CheckCircle2, ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';
import { fireAssessmentFormConversionOnThankYou, gtag_report_conversion } from '@/lib/gtag';

const COPY = {
  ar: {
    tag: 'تم استلام طلب التقييم بنجاح',
    title: 'شكراً لتسجيلك في أكاديمية إسلام تبيان',
    subtitle:
      'تم تسجيل طلب حصتك التجريبية المجانية بنجاح. سيتواصل معك منسق القبول خلال 12 ساعة عبر واتساب أو البريد الإلكتروني لتأكيد موعدك ورابط زووم.',
    nextStepsTitle: 'الخطوات القادمة',
    steps: [
      'مراجعة تفضيلاتك الدراسية واختيار المعلم الأزهري المناسب لمستواك.',
      'تأكيد موعد حصة التقييم المجانية (1-على-1 عبر زووم) على واتساب.',
      'بدء خطة دراسية مخصصة وفق جدولك الزمني.',
    ],
    whatsappBtn: 'تأكيد الموعد سريعاً عبر واتساب',
    homeBtn: 'العودة للرئيسية',
    programsBtn: 'تصفح البرامج الدراسية',
  },
  en: {
    tag: 'Assessment Request Confirmed',
    title: 'Thank You for Registering with Islam Tebyan Academy',
    subtitle:
      'Your free 1-on-1 assessment request has been received. An academic coordinator will contact you within 12 hours via WhatsApp or email to confirm your schedule and Zoom link.',
    nextStepsTitle: 'What Happens Next',
    steps: [
      'Our admissions team matches you with a qualified Al-Azhar graduate teacher.',
      'We confirm your complimentary 1-on-1 Zoom evaluation slot via WhatsApp.',
      'You receive a tailored study roadmap built around your goals and timezone.',
    ],
    whatsappBtn: 'Confirm Quickly on WhatsApp',
    homeBtn: 'Return Home',
    programsBtn: 'Explore Academic Programs',
  },
  fr: {
    tag: "Demande d'évaluation confirmée",
    title: "Merci pour votre inscription à l'Académie Islam Tebyan",
    subtitle:
      "Votre demande de séance d'évaluation gratuite a bien été enregistrée. Un coordinateur académique vous contactera sous 12 heures sur WhatsApp ou par e-mail pour confirmer votre créneau Zoom.",
    nextStepsTitle: 'Prochaines étapes',
    steps: [
      "Sélection d'un enseignant diplômé d'Al-Azhar adapté à votre niveau.",
      "Confirmation de votre créneau d'évaluation individuelle gratuite sur WhatsApp.",
      'Élaboration de votre plan de cours personnalisé selon vos horaires.',
    ],
    whatsappBtn: 'Confirmer sur WhatsApp',
    homeBtn: "Retour à l'accueil",
    programsBtn: 'Découvrir les programmes',
  },
} as const;

export default function ThankYouClient() {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const langKey = locale === 'ar' ? 'ar' : locale === 'fr' ? 'fr' : 'en';
  const copy = COPY[langKey];

  const homeHref = locale === 'en' ? '/' : `/${locale}`;
  const programsHref = locale === 'en' ? '/programs' : `/${locale}/programs`;

  useEffect(() => {
    fireAssessmentFormConversionOnThankYou();
  }, []);

  return (
    <section className="bg-parchment-fade min-h-screen pt-36 pb-24 relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-3xl w-full px-6 relative z-10">
        <div className="bg-white/90 backdrop-blur-md border border-gold-muted/25 rounded-3xl p-8 md:p-12 shadow-[0_24px_80px_rgba(9,21,33,0.08)] text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center text-gold shadow-inner">
            <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
          </div>

          <span
            className={`inline-block text-xs uppercase tracking-[0.22em] text-gold font-bold mb-3 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {copy.tag}
          </span>

          <h1
            className={`text-display text-midnight font-bold mb-4 ${
              isRtl ? 'font-amiri leading-[1.35]' : 'font-cormorant leading-[1.15]'
            }`}
          >
            {copy.title}
          </h1>

          <p
            className={`text-sm md:text-base text-[#3A332A] max-w-2xl mx-auto leading-relaxed mb-8 ${
              isRtl ? 'font-cairo' : 'font-lora'
            }`}
          >
            {copy.subtitle}
          </p>

          <div className="bg-[#FDFAF3] border border-gold-muted/20 rounded-2xl p-6 text-start mb-8">
            <h2
              className={`text-base font-bold text-midnight mb-4 ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {copy.nextStepsTitle}
            </h2>
            <ul className={`space-y-3 text-sm text-[#3A332A] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {copy.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-navy text-gold-champagne text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/201019281416?text=Assalamu%20Alaikum%2C%20I%20just%20submitted%20my%20free%20assessment%20form."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                gtag_report_conversion(
                  'https://wa.me/201019281416?text=Assalamu%20Alaikum%2C%20I%20just%20submitted%20my%20free%20assessment%20form.',
                )
              }
              className={`w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all cursor-pointer ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{copy.whatsappBtn}</span>
            </a>

            <Link
              href={programsHref}
              className={`btn-gold w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              <span>{copy.programsBtn}</span>
              {isRtl ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </Link>

            <Link
              href={homeHref}
              className={`w-full sm:w-auto px-7 py-3.5 rounded-full border border-gold-muted/35 text-midnight hover:bg-navy hover:text-parchment hover:border-navy text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center transition-all ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {copy.homeBtn}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
