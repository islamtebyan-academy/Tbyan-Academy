'use client';

import React from 'react';
import Link from '@/components/ui/PublicLink';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Book, Award, FileText } from 'lucide-react';
import { localePath } from '@/lib/seo';

interface ProgramsShowcaseProps {
  taglineOverride?: string;
  titleOverride?: string;
  subtitleOverride?: string;
  quranTitleOverride?: string;
  quranArabicOverride?: string;
  quranDescOverride?: string;
  quranBooksOverride?: string;
  arabicTitleOverride?: string;
  arabicArabicOverride?: string;
  arabicDescOverride?: string;
  arabicBooksOverride?: string;
  islamicTitleOverride?: string;
  islamicArabicOverride?: string;
  islamicDescOverride?: string;
  islamicBooksOverride?: string;
}

export default function ProgramsShowcase({
  taglineOverride,
  titleOverride,
  subtitleOverride,
  quranTitleOverride,
  quranDescOverride,
  quranBooksOverride,
  arabicTitleOverride,
  arabicDescOverride,
  arabicBooksOverride,
  islamicTitleOverride,
  islamicDescOverride,
  islamicBooksOverride,
}: ProgramsShowcaseProps) {
  const t = useTranslations('Programs');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const programs = [
    {
      icon: <Award className="w-5 h-5 text-[#091521]" aria-hidden="true" />,
      title: quranTitleOverride || t('quranTitle'),
      desc: quranDescOverride || t('quranDesc'),
      books: quranBooksOverride || t('quranBooks'),
      href: `${localePath(locale, '/programs')}?track=quran`,
    },
    {
      icon: <Book className="w-5 h-5 text-[#091521]" aria-hidden="true" />,
      title: arabicTitleOverride || t('arabicTitle'),
      desc: arabicDescOverride || t('arabicDesc'),
      books: arabicBooksOverride || t('arabicBooks'),
      href: `${localePath(locale, '/programs')}?track=arabic`,
    },
    {
      icon: <FileText className="w-5 h-5 text-[#091521]" aria-hidden="true" />,
      title: islamicTitleOverride || t('islamicTitle'),
      desc: islamicDescOverride || t('islamicDesc'),
      books: islamicBooksOverride || t('islamicBooks'),
      href: `${localePath(locale, '/programs')}?track=islamic`,
    },
  ];

  return (
    <section className="bg-[#FDFAF3] py-14 relative z-10 border-b border-[#7A5C12]/20 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-parchment-fade pointer-events-none" />
      <div className="pf-wrap relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
        >
          <span
            className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {taglineOverride || t('title')}
          </span>
          <h2
            className={`pf-type-h2 text-[#091521] font-bold mb-3 ${
              isRtl ? 'font-amiri' : 'font-cormorant'
            }`}
          >
            {titleOverride ||
              (isRtl ? 'مناهج العلوم الشرعية واللغوية' : 'Scholarly Curriculums')}
          </h2>
          <p
            className={`text-[14px] md:text-[15px] leading-relaxed max-w-xl text-[#4A4035] mx-auto mb-10 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {subtitleOverride || t('subtitle')}
          </p>
        </motion.div>

        {/* Refined 3-Column Track Cards: tighter padding, 14px body, redundant Arabic subtitle removed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 text-start">
          {programs.map((prog, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#7A5C12]/20 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-[#D4A843] hover:-translate-y-2 hover:shadow-[0_18px_44px_rgba(139,115,85,0.16)] group relative overflow-hidden pattern-overlay min-w-0"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-white to-[#FDFAF3] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7A5C12]/30 via-[#D4A843] to-[#7A5C12]/30 opacity-75 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div className="relative z-10">
                <div className="w-10 h-10 bg-gradient-to-br from-[#D4A843] to-[#B8841A] text-[#091521] rounded-xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  {prog.icon}
                </div>

                <h3
                  className={`pf-type-h3 font-bold text-[#091521] mb-2 group-hover:text-[#7A5C12] transition-colors duration-300 ${
                    isRtl ? 'font-amiri' : 'font-cormorant'
                  }`}
                >
                  {prog.title}
                </h3>

                <p
                  className={`pf-type-caption text-[#4A4035] mb-4 ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  {prog.desc}
                </p>

                <div className="bg-[#F2ECD8]/80 border border-[#7A5C12]/18 rounded-xl p-3.5 mb-4">
                  <span
                    className={`block pf-type-micro uppercase tracking-wider text-[#7A5C12] font-bold mb-1 ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {isRtl ? 'المتون المقررة' : 'Core Textbooks'}
                  </span>
                  <p
                    className={`pf-type-caption text-[#091521] font-medium ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {prog.books}
                  </p>
                </div>
              </div>

              <Link
                href={prog.href}
                className={`relative z-10 inline-flex items-center gap-2 text-[13px] uppercase tracking-wider text-[#7A5C12] hover:text-[#091521] font-bold transition-colors ${
                  isRtl ? 'font-cairo' : 'font-dm'
                }`}
              >
                <span>{isRtl ? 'تفاصيل المسار الدراسي' : 'View Curriculum'}</span>
                <span
                  className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                >
                  {isRtl ? '←' : '→'}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
