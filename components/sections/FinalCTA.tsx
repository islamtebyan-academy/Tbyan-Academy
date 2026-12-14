'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import React from 'react';
import Link from '@/components/ui/PublicLink';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { BookOpen, MessageSquare } from 'lucide-react';
import { localePath } from '@/lib/seo';

interface FinalCTAProps {
  tagOverride?: string;
  titleOverride?: string;
  descOverride?: string;
  btnCoursesOverride?: string;
  btnContactOverride?: string;
}

export default function FinalCTA({
  tagOverride,
  titleOverride,
  descOverride,
  btnCoursesOverride,
  btnContactOverride,
}: FinalCTAProps) {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const content = {
    ar: {
      tag: 'ابدأ رحلتك الأكاديمية اليوم',
      title: 'تلق العلوم الشرعية بسند متصل',
      desc: 'انضم إلى الحصص الفردية المباشرة مع نخبة من المعلمين خريجي جامعة الأزهر لتنسيق خطتك التعليمية.',
      btnCourses: 'استكشف البرامج الدراسية',
      btnContact: 'تواصل مع المستشار',
    },
    en: {
      tag: 'START YOUR ACADEMIC PATH',
      title: 'Study Under Connected Chains',
      desc: 'Step into private 1-on-1 tutoring with Al-Azhar University graduates. Explore our curriculum or contact our advising desk.',
      btnCourses: 'Explore Programs',
      btnContact: 'Contact Advising',
    },
    fr: {
      tag: 'COMMENCEZ VOTRE PARCOURS',
      title: 'Étudiez sous Isnad Connecté',
      desc: "Rejoignez nos cours particuliers en direct avec des diplômés d'Al-Azhar pour concevoir votre plan d'études.",
      btnCourses: 'Voir les Programmes',
      btnContact: 'Contacter un Conseiller',
    },
  };

  const activeContent = content[locale as keyof typeof content] || content.en;

  return (
    <section className="bg-[#F2ECD8] py-16 relative z-10 border-b border-[#7A5C12]/20 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#F2ECD8] to-[#FDFAF3] pointer-events-none"
      />
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#D4A843]/50 to-transparent z-20 pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:40px_40px] opacity-[0.4]" />
      </div>

      <div className="pf-wrap relative z-10">
        {/* Restored True Frosted Glassmorphic Navy Card with Watermarks, Pulse Glow & Motion */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65 }}
          className="bg-[#122038]/80 backdrop-blur-xl border border-[#D4A843]/40 rounded-3xl p-6 sm:p-10 md:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.45)] relative overflow-hidden group"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#1c2b46]/70 via-[#132034]/82 to-[#0e1726]/85 pointer-events-none"
          />
          <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#7A5C12]/30 via-[#D4A843] to-[#7A5C12]/30" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:24px_24px] opacity-[0.06] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 w-16 h-16 sm:w-28 sm:h-28 bg-[url('/logo-new.webp')] bg-contain bg-no-repeat opacity-[0.22] group-hover:opacity-[0.42] group-hover:scale-105 transition-all duration-1000 pointer-events-none filter invert brightness-200"
          />
          <div
            aria-hidden="true"
            className="absolute left-4 top-4 sm:left-6 sm:top-6 w-16 h-16 sm:w-28 sm:h-28 bg-[url('/logo-new.webp')] bg-contain bg-no-repeat opacity-[0.22] group-hover:opacity-[0.42] group-hover:scale-105 transition-all duration-1000 pointer-events-none filter invert brightness-200"
          />
          <MotionLoop
            aria-hidden="true"
            className="absolute -top-24 left-1/3 w-[320px] h-[320px] bg-[#D4A843]/15 blur-[90px] rounded-full animate-soft-pulse pointer-events-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <span
              className={`inline-block pf-type-caption uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-4 ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {tagOverride || activeContent.tag}
            </span>

            <h2
              className={`pf-type-h2 text-[#FDFAF3] font-bold mb-4 ${
                isRtl ? 'font-amiri' : 'font-cormorant'
              }`}
            >
              {titleOverride || activeContent.title}
            </h2>

            <p
              className={`pf-type-caption max-w-xl text-[#F2ECD8]/90 mx-auto mb-7 ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {descOverride || activeContent.desc}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href={localePath(locale, '/programs')}
                className={`pf-control btn-gold w-full sm:w-auto rounded-full uppercase tracking-wider hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 ${
                  isRtl ? 'font-cairo' : 'font-dm'
                }`}
              >
                <BookOpen className="w-4 h-4 text-[#091521] shrink-0" aria-hidden="true" />
                <span>{btnCoursesOverride || activeContent.btnCourses}</span>
              </Link>

              <Link
                href={localePath(locale, '/contact')}
                className={`pf-control w-full sm:w-auto rounded-full uppercase tracking-wider border border-[#D4A843]/70 text-[#D4A843] bg-white/[0.06] backdrop-blur-md hover:bg-[#D4A843] hover:text-[#091521] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 ${
                  isRtl ? 'font-cairo' : 'font-dm'
                }`}
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{btnContactOverride || activeContent.btnContact}</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
