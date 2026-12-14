'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Award, BookOpen, Clock, Globe2, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface CredibilityProps {
  titleOverride?: string;
  diff1TitleOverride?: string;
  diff1DescOverride?: string;
  diff2TitleOverride?: string;
  diff2DescOverride?: string;
  diff3TitleOverride?: string;
  diff3DescOverride?: string;
  diff4TitleOverride?: string;
  diff4DescOverride?: string;
  diff5TitleOverride?: string;
  diff5DescOverride?: string;
}

export default function Credibility({
  titleOverride,
  diff1TitleOverride,
  diff1DescOverride,
  diff2TitleOverride,
  diff2DescOverride,
  diff3TitleOverride,
  diff3DescOverride,
  diff4TitleOverride,
  diff4DescOverride,
  diff5TitleOverride,
  diff5DescOverride,
}: CredibilityProps) {
  const t = useTranslations('Credibility');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const differentiators = [
    {
      icon: <Award className="text-[#D4A843] w-5 h-5" aria-hidden="true" />,
      title: diff1TitleOverride || t('diff1Title'),
      desc: diff1DescOverride || t('diff1Desc'),
    },
    {
      icon: <UserCheck className="text-[#D4A843] w-5 h-5" aria-hidden="true" />,
      title: diff2TitleOverride || t('diff2Title'),
      desc: diff2DescOverride || t('diff2Desc'),
    },
    {
      icon: <Globe2 className="text-[#D4A843] w-5 h-5" aria-hidden="true" />,
      title: diff3TitleOverride || t('diff3Title'),
      desc: diff3DescOverride || t('diff3Desc'),
    },
    {
      icon: <BookOpen className="text-[#D4A843] w-5 h-5" aria-hidden="true" />,
      title: diff4TitleOverride || t('diff4Title'),
      desc: diff4DescOverride || t('diff4Desc'),
    },
    {
      icon: <Clock className="text-[#D4A843] w-5 h-5" aria-hidden="true" />,
      title: diff5TitleOverride || t('diff5Title'),
      desc: diff5DescOverride || t('diff5Desc'),
    },
  ];

  return (
    <section className="bg-[#152238] py-16 relative z-10 border-b border-[#D4A843]/25 overflow-hidden">
      {/* Visible geometric pattern & ambient luminous glows behind glass cards so blur/refraction truly shines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:72px_72px] opacity-[0.09] filter invert pointer-events-none"
      />
      <MotionLoop
        aria-hidden="true"
        className="absolute -top-24 left-1/4 w-[460px] h-[340px] rounded-full bg-[#D4A843]/[0.16] blur-[110px] animate-soft-pulse pointer-events-none"
      />
      <MotionLoop
        aria-hidden="true"
        className="absolute -bottom-24 right-1/4 w-[460px] h-[340px] rounded-full bg-[#3A68B8]/[0.2] blur-[120px] animate-soft-pulse [animation-delay:1.5s] pointer-events-none"
      />

      <div className="pf-wrap relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className={`pf-type-h2 text-[#FDFAF3] font-bold mb-10 max-w-2xl mx-auto ${
            isRtl ? 'font-amiri' : 'font-cormorant'
          }`}
        >
          {titleOverride || t('title')}
        </motion.h2>

        {/* Restored 3+2 Frosted Glassmorphic Luxury Grid with Micro-Animations */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 items-stretch">
          {differentiators.map((diff, index) => {
            let gridClasses = 'col-span-1 min-w-0';
            if (index < 3) {
              gridClasses += ' md:col-span-2';
            } else if (index === 3) {
              gridClasses += ' md:col-span-2 md:col-start-2';
            } else {
              gridClasses += ' md:col-span-2';
            }

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`${gridClasses} group glass-dark-card border border-[#D4A843]/30 rounded-2xl p-5 flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_14px_45px_rgba(0,0,0,0.42)] hover:border-[#D4A843]/80 h-full relative overflow-hidden`}
              >
                {/* Top animated gold accent hairline */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7A5C12]/30 via-[#D4A843] to-[#7A5C12]/30 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Hover subtle internal gold sheen */}
                <div
                  aria-hidden="true"
                  className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-[#D4A843]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />

                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="w-11 h-11 bg-white/[0.06] backdrop-blur-md border border-[#D4A843]/30 rounded-full flex items-center justify-center mb-3.5 shadow-md text-[#D4A843] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    {diff.icon}
                  </div>

                  <h3
                    className={`pf-type-h3 font-bold text-[#D4A843] mb-2 w-full text-center transition-colors duration-300 group-hover:text-[#F2ECD8] ${
                      isRtl ? 'font-amiri' : 'font-cormorant'
                    }`}
                  >
                    {diff.title}
                  </h3>

                  <p
                    className={`pf-type-caption text-[#F2ECD8]/90 w-full text-center ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {diff.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
