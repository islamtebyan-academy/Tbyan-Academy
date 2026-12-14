'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import React from 'react';
import Link from '@/components/ui/PublicLink';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Scroll, UserCheck, GraduationCap, ArrowRight, ArrowLeft } from 'lucide-react';
import { localePath } from '@/lib/seo';

interface AboutTeaserProps {
  titleOverride?: string;
  subtitleOverride?: string;
  buttonOverride?: string;
  tagOverride?: string;
  philosophyTitleOverride?: string;
  philosophyTextOverride?: string;
  pillar1TitleOverride?: string;
  pillar1TextOverride?: string;
  pillar2TitleOverride?: string;
  pillar2TextOverride?: string;
}

export default function AboutTeaser({
  titleOverride,
  subtitleOverride,
  buttonOverride,
  tagOverride,
  philosophyTitleOverride,
  philosophyTextOverride,
  pillar1TitleOverride,
  pillar1TextOverride,
  pillar2TitleOverride,
  pillar2TextOverride,
}: AboutTeaserProps) {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const content = {
    ar: {
      tag: 'عن أكاديمية إسلام تبيان',
      title: 'رؤية أكاديمية تجمع الأصالة والمعاصرة',
      subtitle:
        'نسعى لبناء جيل يعتز بدينه ولغته من خلال الجمع بين الرصانة العلمية العتيقة والتعليم التفاعلي الفردي الحديث.',
      philosophyTitle: 'فلسفتنا التعليمية',
      philosophyText:
        'نؤمن في إسلام تبيان بأن العلوم الشرعية واللغة العربية لا تؤخذ إلا بالتلقي المباشر والمشافهة عن أهل العلم المتخصصين، وفق منهجية السند المتصل.',
      pillar1Title: 'منهجية السند المتصل',
      pillar1Text:
        'تلق العلوم الشرعية وحفظ القرآن الكريم بإسناد متصل على يد نخبة من المعلمين خريجي جامعة الأزهر المجازين.',
      pillar2Title: 'التعليم الفردي المباشر',
      pillar2Text:
        'حصص خاصة 1-على-1 مباشرة تضمن التركيز الكامل ومراعاة الفروق الفردية وتعديل المنهج حسب سرعة الطالب.',
      pillar3Title: 'هيئة تدريس أزهرية',
      pillar3Text:
        'معلمون وأكاديميون متخصصون خريجو جامعة الأزهر يجيدون العربية والإنجليزية والفرنسية وفق معايير علمية رصينة.',
      btnText: 'اقرأ المزيد عن رسالتنا',
    },
    en: {
      tag: 'ABOUT OUR MISSION',
      title: 'Connecting Heritage with Modern Study',
      subtitle:
        'We preserve traditional scholarly rigor while offering live individual tutoring to raise a generation rooted in faith and classical Arabic.',
      philosophyTitle: 'Our Educational Philosophy',
      philosophyText:
        'Sacred knowledge and Arabic are best received through direct oral transmission (Talaqqi) from qualified teachers along connected chains of Isnad.',
      pillar1Title: 'Connected Chains (Isnad)',
      pillar1Text:
        'Acquire sacred knowledge and Quran recitation with connected transmission under Al-Azhar University graduate instructors.',
      pillar2Title: 'One-on-One Tutoring',
      pillar2Text:
        'Live private sessions ensuring full engagement, personalized pacing, and tailored syllabi designed around your schedule.',
      pillar3Title: 'Al-Azhar Graduate Faculty',
      pillar3Text:
        'Selected Al-Azhar University graduates combining traditional mastery with fluent Arabic, English, and French instruction.',
      btnText: 'Read More About Our Mission',
    },
    fr: {
      tag: "À PROPOS DE L'ACADÉMIE",
      title: 'Héritage Sacré et Éducation Moderne',
      subtitle:
        "Nous préservons la rigueur académique traditionnelle grâce à des cours particuliers en ligne interactifs et personnalisés.",
      philosophyTitle: 'Notre Philosophie',
      philosophyText:
        "Les sciences islamiques et l'arabe s'acquièrent par transmission orale directe (Talaqqi) auprès d'enseignants qualifiés selon l'Isnad.",
      pillar1Title: 'Chaîne de Transmission',
      pillar1Text:
        "Étudiez le Coran et les sciences islamiques avec une chaîne de transmission vérifiée auprès de diplômés d'Al-Azhar.",
      pillar2Title: 'Cours Particuliers En Direct',
      pillar2Text:
        'Des séances individuelles assurant une attention totale, un rythme adapté et un programme conçu selon vos objectifs.',
      pillar3Title: "Diplômés d'Al-Azhar",
      pillar3Text:
        "Des enseignants diplômés d'Al-Azhar maîtrisant le français, l'anglais et l'arabe pour un apprentissage clair et fluide.",
      btnText: 'En Savoir Plus Sur Notre Mission',
    },
  };

  const activeContent = content[locale as keyof typeof content] || content.en;

  return (
    <section className="bg-[#FFFFFF] py-16 relative z-10 border-b border-[#7A5C12]/20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F2ECD8]/30 to-white pointer-events-none" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:60px_60px] opacity-[0.04] pointer-events-none"
      />
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent" />

      <div className="pf-wrap relative z-10">
        <div className="text-center mb-12">
          <span
            className={`inline-block pf-type-caption uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-3 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {tagOverride || activeContent.tag}
          </span>
          <h2
            className={`pf-type-h2 text-[#091521] font-bold max-w-3xl mx-auto mb-4 ${
              isRtl ? 'font-amiri' : 'font-cormorant'
            }`}
          >
            {titleOverride || activeContent.title}
          </h2>
          <p
            className={`pf-type-lead pf-measure text-[#4A4035] mx-auto ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {subtitleOverride || activeContent.subtitle}
          </p>
        </div>

        {/* Preserved Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
          {/* Column 1: Preserved Navy & Gold Glassmorphic Philosophy Card with Motion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="xl:col-span-6 bg-[#122038]/90 backdrop-blur-xl border border-[#D4A843]/35 hover:border-[#D4A843]/65 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between group transition-all duration-500 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#223554]/85 via-[#16243b]/92 to-[#0c1424]/95 pointer-events-none" aria-hidden="true" />
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7A5C12] via-[#D4A843] to-[#7A5C12] opacity-85" />
            <div
              aria-hidden="true"
              className="absolute right-4 bottom-4 w-28 h-28 bg-[url('/logo-new.webp')] bg-contain bg-no-repeat opacity-[0.1] filter invert brightness-200 pointer-events-none group-hover:scale-110 transition-transform duration-1000"
            />
            <MotionLoop
              aria-hidden="true"
              className="absolute -top-10 -left-10 w-[180px] h-[180px] bg-[#D4A843]/12 blur-[60px] rounded-full animate-soft-pulse pointer-events-none"
            />

            <div className="relative z-10 text-center">
              <div
                dir="rtl"
                className="text-[#D4A843]/90 pf-type-body font-cairo mb-3 select-none transition-all duration-500 group-hover:text-[#D4A843] group-hover:scale-[1.02]"
              >
                بسم الله الرحمن الرحيم
              </div>

              <div
                dir="rtl"
                className="text-[#D4A843] pf-type-h3 font-cairo mb-5 select-none transition-all duration-500 group-hover:scale-[1.03]"
              >
                ﴿ونزلنا عليك الكتاب تبيانا لكل شيء﴾
              </div>

              <h3
                className={`pf-type-h3 text-[#FDFAF3] font-bold mb-3 text-center transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-[#D4A843] ${
                  isRtl ? 'font-amiri' : 'font-cormorant'
                }`}
              >
                {philosophyTitleOverride || activeContent.philosophyTitle}
              </h3>

              <p
                className={`pf-type-caption pf-measure text-[#F2ECD8]/90 text-start mx-auto ${
                  isRtl ? 'font-cairo' : 'font-dm'
                }`}
              >
                {philosophyTextOverride || activeContent.philosophyText}
              </p>
            </div>

            <div className="relative z-10 mt-6 pt-5 border-t border-[#D4A843]/25 flex items-center justify-between">
              <span className="pf-type-micro uppercase tracking-widest text-[#D4A843] font-semibold font-dm">
                AL-AZHAR SCHOLASTIC WAY
              </span>
              <MotionLoop className="w-2 h-2 rounded-full bg-[#D4A843] rotate-45 animate-pulse" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Column 2: Preserved Key Pillars Stack with Staggered Motion */}
          <div className="xl:col-span-6 flex flex-col justify-center space-y-4">
            {[
              {
                icon: <Scroll className="w-5 h-5" aria-hidden="true" />,
                title: pillar1TitleOverride || activeContent.pillar1Title,
                text: pillar1TextOverride || activeContent.pillar1Text,
              },
              {
                icon: <UserCheck className="w-5 h-5" aria-hidden="true" />,
                title: pillar2TitleOverride || activeContent.pillar2Title,
                text: pillar2TextOverride || activeContent.pillar2Text,
              },
              {
                icon: <GraduationCap className="w-5 h-5" aria-hidden="true" />,
                title: activeContent.pillar3Title,
                text: activeContent.pillar3Text,
              },
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#FFFFFF] border border-[#7A5C12]/20 rounded-2xl p-5 flex flex-col sm:flex-row gap-3.5 items-start hover:border-[#D4A843]/60 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group text-start"
              >
                <div className="p-2.5 bg-[#F2ECD8] rounded-xl border border-[#7A5C12]/25 text-[#7A5C12] group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shrink-0">
                  {pillar.icon}
                </div>
                <div className="space-y-1.5 min-w-0">
                  <h3
                    className={`pf-type-h3 text-[#091521] font-bold group-hover:text-[#7A5C12] transition-colors ${
                      isRtl ? 'font-amiri' : 'font-cormorant'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`pf-type-caption pf-measure text-[#4A4035] ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {pillar.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href={localePath(locale, '/about')}
            className={`pf-type-label uppercase tracking-wider font-bold text-[#7A5C12] hover:text-[#091521] transition-colors inline-flex items-center gap-2 group ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            <span>{buttonOverride || activeContent.btnText}</span>
            {isRtl ? (
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
            ) : (
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            )}
          </Link>
        </div>
      </div>
    </section>
  );
}
