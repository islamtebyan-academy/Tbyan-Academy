'use client';

import React, { useEffect } from 'react';
import Link from '@/components/ui/PublicLink';
import { useLocale } from 'next-intl';
import { CheckCircle2, ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';
import { fireAssessmentFormConversionOnThankYou, gtag_report_conversion } from '@/lib/gtag';
import { localePath } from '@/lib/seo';

const COPY = {
  ar: {
    tag: 'تم استلام طلب التقييم بنجاح',
    title: 'شكراً لتسجيلك معنا',
    subtitle:
      'تم تسجيل طلب حصتك التجريبية المجانية بنجاح. سيتواصل معك منسق القبول خلال 12 ساعة عبر واتساب أو البريد الإلكتروني لتأكيد موعدك ورابط زووم.',
    nextStepsTitle: 'الخطوات القادمة',
    steps: [
      'مراجعة تفضيلاتك الدراسية واختيار المعلم الأزهري المناسب لمستواك.',
      'تأكيد موعد حصة التقييم المجانية (1-على-1 عبر زووم) على واتساب.',
      'بدء خطة دراسية مخصصة وفق جدولك الزمني.',
    ],
    whatsappBtn: 'تأكيد عبر واتساب',
    homeBtn: 'العودة للرئيسية',
    programsBtn: 'تصفح البرامج',
  },
  en: {
    tag: 'Assessment Request Confirmed',
    title: 'Thank You for Registering',
    subtitle:
      'Your free 1-on-1 assessment request has been received. An academic coordinator will contact you within 12 hours via WhatsApp or email to confirm your schedule and Zoom link.',
    nextStepsTitle: 'What Happens Next',
    steps: [
      'Our admissions team matches you with a qualified Al-Azhar graduate teacher.',
      'We confirm your complimentary 1-on-1 Zoom evaluation slot via WhatsApp.',
      'You receive a tailored study roadmap built around your goals and timezone.',
    ],
    whatsappBtn: 'Confirm on WhatsApp',
    homeBtn: 'Return Home',
    programsBtn: 'Explore Programs',
  },
  fr: {
    tag: "Demande d'évaluation confirmée",
    title: 'Merci pour Votre Inscription',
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
    programsBtn: 'Voir les programmes',
  },
} as const;

export default function ThankYouClient() {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const langKey = locale === 'ar' ? 'ar' : locale === 'fr' ? 'fr' : 'en';
  const copy = COPY[langKey];

  const homeHref = localePath(locale, '/');
  const programsHref = localePath(locale, '/programs');
  const waUrl = 'https://wa.me/201019281416?text=Assalamu%20Alaikum%2C%20I%20just%20submitted%20my%20free%20assessment%20form.';

  useEffect(() => {
    if (typeof window.gtag === 'function') {
      fireAssessmentFormConversionOnThankYou();
      return;
    }
    // Allow delayed tag initialization, while keeping a direct visit free of conversion events.
    let attempts = 0;
    const timer = window.setInterval(() => {
      if (typeof window.gtag === 'function' || ++attempts >= 20) {
        window.clearInterval(timer);
        fireAssessmentFormConversionOnThankYou();
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#FDFAF3] min-h-screen pt-28 lg:pt-32 pb-16 lg:pb-20 relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDFAF3] to-[#F2ECD8] pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10">
        <div className="max-w-3xl mx-auto bg-white border border-gold-muted/25 rounded-3xl p-6 lg:p-12 shadow-[0_24px_80px_rgba(9,21,33,0.08)] text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-[#7A5C12]">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>

          <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-3 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {copy.tag}
          </span>

          <h1 className={`pf-type-h1 text-midnight font-bold mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {copy.title}
          </h1>

          <p className={`pf-type-body pf-measure mx-auto text-[#3A332A] mb-8 ${isRtl ? 'font-cairo' : 'font-lora'}`}>
            {copy.subtitle}
          </p>

          <div className="bg-[#FDFAF3] border border-gold-muted/20 rounded-2xl p-6 text-start mb-8">
            <h2 className={`pf-type-h3 font-bold text-midnight mb-4 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {copy.nextStepsTitle}
            </h2>
            <ul className={`space-y-3 pf-type-body text-[#1C1C1E] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {copy.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#091521] text-[#D4A843] pf-type-micro font-bold flex items-center justify-center shrink-0 mt-1">
                    {idx + 1}
                  </span>
                  <span className="pf-measure">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => gtag_report_conversion(waUrl)}
              className={`w-full sm:w-auto pf-control rounded-full bg-[#065F46] text-[#FFFFFF] uppercase tracking-wider font-bold shadow-md hover:opacity-95 transition-all cursor-pointer ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{copy.whatsappBtn}</span>
            </a>

            <Link
              href={programsHref}
              className={`btn-gold w-full sm:w-auto pf-control rounded-full uppercase tracking-wider font-bold ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              <span>{copy.programsBtn}</span>
              {isRtl ? <ArrowLeft size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
            </Link>

            <Link
              href={homeHref}
              className={`w-full sm:w-auto pf-control rounded-full border border-gold-muted/40 bg-white text-midnight hover:bg-[#091521] hover:text-parchment hover:border-[#091521] uppercase tracking-wider font-bold transition-all ${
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
