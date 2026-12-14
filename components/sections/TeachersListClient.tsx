'use client';

import React from 'react';
import Link from '@/components/ui/PublicLink';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { localePath } from '@/lib/seo';

export interface TeacherListItem {
  slug: string;
  name: string;
  title: string;
  specialty: string;
  education: string;
  languages: string;
  bio: string;
  image: string;
}

interface TeachersListClientProps {
  loc: 'ar' | 'en' | 'fr';
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    specialty: string;
    education: string;
    languages: string;
    cta: string;
  };
  scholars: TeacherListItem[];
}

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
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

export default function TeachersListClient({ loc, copy, scholars }: TeachersListClientProps) {
  const isRtl = loc === 'ar';

  return (
    <div className="pf-wrap relative z-10">
      {/* Animated Page Header with Compact Refined Subtitle */}
      <motion.div
        className="text-center mb-10 lg:mb-12"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          variants={fadeInUp}
          className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 ${
            isRtl ? 'font-cairo' : 'font-dm'
          }`}
        >
          {copy.eyebrow}
        </motion.span>
        <motion.h1
          variants={fadeInUp}
          className={`pf-type-h1 text-[#091521] mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}
        >
          {copy.heading}
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          className={`text-[14px] md:text-[15px] leading-relaxed text-[#4A4035] max-w-2xl mx-auto ${
            isRtl ? 'font-cairo' : 'font-dm'
          }`}
        >
          {copy.subtitle}
        </motion.p>
      </motion.div>

      {/* Animated Scholar Cards with Horizontal & Vertical Metadata Dividers */}
      <div className="space-y-7 text-start">
        {scholars.map((teacher, idx) => (
          <motion.article
            key={teacher.slug}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="group bg-[#FFFFFF] border border-[#7A5C12]/22 hover:border-[#D4A843] rounded-3xl overflow-hidden shadow-[0_10px_32px_rgba(9,21,33,0.06)] hover:shadow-[0_18px_46px_rgba(9,21,33,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col lg:flex-row items-stretch"
          >
            {/* Left Portrait + Midnight Nameplate */}
            <div className="lg:w-76 shrink-0 bg-[#091521] flex flex-col">
              <div className="overflow-hidden bg-[#091521]">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  width={480}
                  height={384}
                  preload={idx === 0}
                  fetchPriority={idx === 0 ? 'high' : idx >= 3 ? 'low' : 'auto'}
                  sizes="(max-width: 768px) 360px, 320px"
                  quality={65}
                  className="w-full h-60 sm:h-64 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4 lg:p-5 bg-[#091521] border-t border-[#D4A843]/30 flex-1 flex flex-col justify-center">
                <h2
                  className={`text-[20px] leading-snug font-bold text-[#FDFAF3] mb-1 ${
                    isRtl ? 'font-amiri' : 'font-cormorant'
                  }`}
                >
                  {teacher.name}
                </h2>
                <p
                  className={`text-[12.5px] leading-snug text-[#D4A843] font-semibold ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  {teacher.title}
                </p>
              </div>
            </div>

            {/* Right Scholarly Details Panel */}
            <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                {/* Compact Bio Paragraph */}
                <p
                  className={`text-[13.5px] md:text-[14px] leading-relaxed text-[#4A4035] ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  {teacher.bio}
                </p>

                {/* Horizontal Divider above & below + Vertical Dividers between the 3 columns */}
                <dl
                  className={`grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#7A5C12]/18 mt-4 pt-4 pb-4 border-t border-b border-[#7A5C12]/18 ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  <div className="min-w-0 py-2.5 sm:py-0 first:pt-0 sm:pe-4">
                    <dt className="text-[11px] uppercase tracking-wider text-[#7A5C12] font-bold mb-1">
                      {copy.specialty}
                    </dt>
                    <dd className="text-[13px] leading-snug text-[#091521] font-semibold">
                      {teacher.specialty}
                    </dd>
                  </div>
                  <div className="min-w-0 py-2.5 sm:py-0 sm:px-4">
                    <dt className="text-[11px] uppercase tracking-wider text-[#7A5C12] font-bold mb-1">
                      {copy.education}
                    </dt>
                    <dd className="text-[13px] leading-snug text-[#091521] font-semibold">
                      {teacher.education}
                    </dd>
                  </div>
                  <div className="min-w-0 py-2.5 sm:py-0 last:pb-0 sm:ps-4">
                    <dt className="text-[11px] uppercase tracking-wider text-[#7A5C12] font-bold mb-1">
                      {copy.languages}
                    </dt>
                    <dd className="text-[13px] leading-snug text-[#091521] font-semibold">
                      {teacher.languages}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-1">
                <Link
                  href={localePath(loc, `/teachers/${teacher.slug}`)}
                  className={`group/cta pf-control btn-gold rounded-full whitespace-nowrap w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  <span>{copy.cta}</span>
                  {isRtl ? (
                    <ArrowLeft size={15} aria-hidden="true" className="transition-transform duration-200 group-hover/cta:-translate-x-1" />
                  ) : (
                    <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover/cta:translate-x-1" />
                  )}
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Female Al-Azhar Faculty Confirmation Banner (Preserving Privacy — No Public Photos/Names) */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="mt-8 bg-[#091521] border border-[#D4A843]/35 rounded-3xl p-6 lg:p-8 text-start flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-lg relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-2xl">
          <span
            className={`inline-block text-[11px] uppercase tracking-[0.18em] text-[#D4A843] font-bold mb-1.5 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {isRtl ? 'قسم الأخوات والأطفال' : loc === 'fr' ? 'SECTION SŒURS & ENFANTS' : 'SISTERS & CHILDREN DIVISION'}
          </span>
          <h2 className={`text-[20px] font-bold text-[#FDFAF3] mb-1.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {isRtl
              ? 'معلمات أزهريات مجازات متاحات عند الطلب'
              : loc === 'fr'
                ? 'Enseignantes diplômées d’Al-Azhar disponibles sur demande'
                : 'Female Al-Azhar Scholars Available on Request'}
          </h2>
          <p className={`text-[13.5px] text-[#F2ECD8]/85 leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {isRtl
              ? 'بالإضافة إلى الهيئة المنشورة أعلاه، تضم الأكاديمية معلمات أزهريات مجازات للتدريس وتقييم المستوى للأخوات والأطفال وفق جدولك المحلي على مدار 24 ساعة (لا تُنشر صورهن أو بياناتهن الشخصية حفاظاً على الخصوصية).'
              : loc === 'fr'
                ? 'En plus des profils présentés ci-dessus, des enseignantes certifiées d’Al-Azhar assurent les évaluations gratuites et les cours 24h/24 pour les sœurs et enfants (sans publication publique de photos par respect de leur confidentialité).'
                : 'In addition to our featured male faculty above, certified female Al-Azhar scholars conduct both complimentary assessments and ongoing 24/7 classes for sisters and children across all time zones (private profiles are not published online out of respect for privacy).'}
          </p>
        </div>

        <Link
          href={localePath(loc, '/book')}
          className={`relative z-10 btn-gold pf-control rounded-full whitespace-nowrap shrink-0 w-full md:w-auto justify-center hover:scale-[1.02] transition-transform ${
            isRtl ? 'font-cairo' : 'font-dm'
          }`}
        >
          <span>
            {isRtl
              ? 'اطلب التقييم مع معلمة'
              : loc === 'fr'
                ? 'Demander une enseignante'
                : 'Request Female Scholar'}
          </span>
          {isRtl ? <ArrowLeft size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
        </Link>
      </motion.div>
    </div>
  );
}
