'use client';

import React from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { resolveOptimizedImage } from '@/lib/images';

interface MethodologyProps {
  titleOverride?: string;
  subtitleOverride?: string;
  pillar1TitleOverride?: string;
  pillar1DescOverride?: string;
  pillar1ImageOverride?: string;
  pillar2TitleOverride?: string;
  pillar2DescOverride?: string;
  pillar2ImageOverride?: string;
  pillar3TitleOverride?: string;
  pillar3DescOverride?: string;
  pillar3ImageOverride?: string;
}

export default function Methodology({
  titleOverride,
  subtitleOverride,
  pillar1TitleOverride,
  pillar1DescOverride,
  pillar1ImageOverride,
  pillar2TitleOverride,
  pillar2DescOverride,
  pillar2ImageOverride,
  pillar3TitleOverride,
  pillar3DescOverride,
  pillar3ImageOverride,
}: MethodologyProps) {
  const t = useTranslations('Method');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const pillars = [
    {
      title: pillar1TitleOverride || t('pillar1Title'),
      desc: pillar1DescOverride || t('pillar1Desc'),
      arabicSymbol: 'أثر',
      image: resolveOptimizedImage(pillar1ImageOverride, '/images/pillar-manuscript.webp'),
    },
    {
      title: pillar2TitleOverride || t('pillar2Title'),
      desc: pillar2DescOverride || t('pillar2Desc'),
      arabicSymbol: 'فرد',
      image: resolveOptimizedImage(pillar2ImageOverride, '/images/pillar-study.webp'),
    },
    {
      title: pillar3TitleOverride || t('pillar3Title'),
      desc: pillar3DescOverride || t('pillar3Desc'),
      arabicSymbol: 'فهم',
      image: resolveOptimizedImage(pillar3ImageOverride, '/images/pillar-astrolabe.webp'),
    },
  ];

  return (
    <section className="bg-[#22314b] py-16 border-b border-[#D4A843]/20 relative z-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#D4A843]/5 blur-[150px] rounded-full pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#7A5C12]/5 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="pf-wrap relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span
            className={`inline-block pf-type-caption uppercase tracking-[0.2em] text-[#D4A843] font-bold mb-3 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {titleOverride || t('title')}
          </span>
          <h2
            className={`pf-type-h2 text-[#FDFAF3] font-bold max-w-2xl mx-auto ${
              isRtl ? 'font-amiri' : 'font-cormorant'
            }`}
          >
            {subtitleOverride || t('subtitle')}
          </h2>
        </motion.div>

        {/* Preserved Alternating Two-Column Editorial Pillars with Calligraphy Seals & Motion */}
        <div className="flex flex-col gap-10">
          {pillars.map((p, index) => {
            const isEven = index % 2 === 1;
            const directionClass = isEven ? 'xl:flex-row' : 'xl:flex-row-reverse';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`flex flex-col ${directionClass} items-center gap-6 xl:gap-10 bg-[#FDFAF3]/95 backdrop-blur-lg border border-[#D4A843]/30 p-5 lg:p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.22)] hover:border-[#D4A843] hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(212,168,67,0.18)] transition-all duration-500 group relative overflow-hidden`}
              >
                <div className="w-full xl:w-1/2 border border-[#7A5C12]/20 rounded-2xl overflow-hidden aspect-[4/3] relative shrink-0 shadow-md group-hover:border-[#D4A843]/60 transition-colors duration-500 bg-[#091521]">
                  <Image
                    fetchPriority="low"
                    src={p.image}
                    alt={p.title}
                    width={640}
                    height={480}
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    quality={75}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#091521]/55 to-transparent pointer-events-none"
                  />
                  <div
                    className={`absolute bottom-4 ${
                      isRtl ? 'left-4' : 'right-4'
                    } z-20 bg-[#091521]/75 backdrop-blur-md border border-[#D4A843]/40 px-4 py-1.5 rounded-xl text-[#D4A843] font-cairo pf-type-h3 shadow-lg select-none`}
                  >
                    {p.arabicSymbol}
                  </div>
                </div>

                <div className="w-full xl:w-1/2 flex flex-col text-start justify-center min-w-0">
                  <span className="pf-type-micro font-bold text-[#7A5C12] tracking-widest uppercase border-b border-[#7A5C12]/25 pb-1.5 mb-3 inline-block w-fit font-dm">
                    0{index + 1} / 03
                  </span>
                  <div className="flex items-center gap-2.5 mb-3">
                    <span
                      aria-hidden="true"
                      className="text-[#7A5C12] pf-type-caption group-hover:rotate-45 transition-transform duration-500 shrink-0"
                    >
                      ◆
                    </span>
                    <h3
                      className={`pf-type-h3 font-bold text-[#091521] ${
                        isRtl ? 'font-amiri' : 'font-cormorant'
                      }`}
                    >
                      {p.title}
                    </h3>
                  </div>
                  <p
                    className={`pf-type-caption pf-measure text-[#4A4035] ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {p.desc}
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
