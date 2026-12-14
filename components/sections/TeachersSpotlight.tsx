'use client';

import React from 'react';
import Link from '@/components/ui/PublicLink';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { resolveOptimizedImage } from '@/lib/images';
import { localePath } from '@/lib/seo';

interface TeachersSpotlightProps {
  tagOverride?: string;
  titleOverride?: string;
  subtitleOverride?: string;
  viewAllOverride?: string;
  teacher1Name?: string;
  teacher1Title?: string;
  teacher1Specialty?: string;
  teacher1Education?: string;
  teacher1Languages?: string;
  teacher1Ijazah1?: string;
  teacher1Ijazah2?: string;
  teacher1Image?: string;
  teacher2Name?: string;
  teacher2Title?: string;
  teacher2Specialty?: string;
  teacher2Education?: string;
  teacher2Languages?: string;
  teacher2Ijazah1?: string;
  teacher2Ijazah2?: string;
  teacher2Image?: string;
  teacher3Name?: string;
  teacher3Title?: string;
  teacher3Specialty?: string;
  teacher3Education?: string;
  teacher3Languages?: string;
  teacher3Ijazah1?: string;
  teacher3Ijazah2?: string;
  teacher3Image?: string;
}

export default function TeachersSpotlight(props: TeachersSpotlightProps) {
  const t = useTranslations('Teachers');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const teachers = [
    {
      name:
        props.teacher1Name ||
        (locale === 'ar'
          ? 'الشيخ أحمد يحيى زكريا'
          : locale === 'fr'
            ? 'Cheikh Ahmed Yahya Zakaria'
            : 'Sheikh Ahmed Yahya Zakaria'),
      title:
        props.teacher1Title ||
        (locale === 'ar'
          ? 'معلم القرآن والعربية لغير الناطقين بها'
          : locale === 'fr'
            ? "Enseignant du Coran et de l'Arabe"
            : 'Quran & Arabic Instructor'),
      specialty:
        props.teacher1Specialty ||
        (locale === 'ar' ? 'القرآن والتجويد والعربية' : locale === 'fr' ? 'Coran, Tajwid & Arabe' : 'Quran, Tajweed & Arabic'),
      education:
        props.teacher1Education ||
        (locale === 'ar' ? 'جامعة الأزهر الشريف' : locale === 'fr' ? "Université d'Al-Azhar" : 'Al-Azhar University'),
      languages:
        props.teacher1Languages ||
        (locale === 'ar' ? 'العربية، الإنجليزية، الفرنسية' : locale === 'fr' ? 'Arabe, Anglais, Français' : 'Arabic, English, French'),
      slug: 'ahmed-yahya-zakaria',
      ijazat: [
        props.teacher1Ijazah1 ||
          (locale === 'ar' ? 'إجازة حفص عن عاصم بالسند المتصل' : locale === 'fr' ? 'Ijaza Hafs avec Isnad connecté' : 'Hafs recitation Ijaza with connected Isnad'),
        props.teacher1Ijazah2 ||
          (locale === 'ar' ? 'إجازات قرآنية من كبار القراء' : locale === 'fr' ? 'Ijazat de savants renommés' : 'Ijazat from senior Quran scholars'),
      ],
      image: resolveOptimizedImage(props.teacher1Image, '/images/teacher_ahmed_yahya.webp'),
    },
    {
      name:
        props.teacher2Name ||
        (locale === 'ar' ? 'الشيخ محمد بدر حسين' : 'Sheikh Mohamed Badr'),
      title:
        props.teacher2Title ||
        (locale === 'ar'
          ? 'خريج الأزهر ومعلم العلوم الشرعية'
          : locale === 'fr'
            ? "Diplômé d'Al-Azhar & Enseignant"
            : 'Al-Azhar Graduate & Shariah Instructor'),
      specialty:
        props.teacher2Specialty ||
        (locale === 'ar' ? 'التفسير والفقه المالكي والمنطق' : locale === 'fr' ? 'Tafsir, Fiqh & Logique' : 'Tafsir, Maliki Fiqh & Logic'),
      education:
        props.teacher2Education ||
        (locale === 'ar' ? 'ماجستير جامعة الأزهر الشريف' : locale === 'fr' ? "Master, Université d'Al-Azhar" : 'MA, Al-Azhar University'),
      languages:
        props.teacher2Languages ||
        (locale === 'ar' ? 'العربية، الإنجليزية' : locale === 'fr' ? 'Arabe, Anglais' : 'Arabic, English'),
      slug: 'mohamed-badr',
      ijazat: [
        props.teacher2Ijazah1 ||
          (locale === 'ar' ? 'إجازة بالقراءات المتواترة بسند متصل' : locale === 'fr' ? 'Isnad connecté dans plusieurs Qiraat' : 'Connected Isnad in multiple Qiraat'),
        props.teacher2Ijazah2 ||
          (locale === 'ar' ? 'إجازات في النحو والفقه والعقيدة' : locale === 'fr' ? 'Ijazas en grammaire et Fiqh' : 'Ijazas in grammar, Fiqh & theology'),
      ],
      image: resolveOptimizedImage(props.teacher2Image, '/images/teacher_mohamed_badr.webp'),
    },
    {
      name:
        props.teacher3Name ||
        (locale === 'ar' ? 'د. حمادة عطية نادي' : 'Dr. Hamada Attia Nady'),
      title:
        props.teacher3Title ||
        (locale === 'ar'
          ? 'باحث دكتوراه في المناهج وطرق التدريس'
          : locale === 'fr'
            ? 'Doctorant en Didactique'
            : 'PhD Researcher in Curriculum'),
      specialty:
        props.teacher3Specialty ||
        (locale === 'ar' ? 'المناهج والخط العربي' : locale === 'fr' ? 'Didactique & Calligraphie' : 'Curriculum & Calligraphy'),
      education:
        props.teacher3Education ||
        (locale === 'ar' ? 'جامعة الأزهر الشريف' : locale === 'fr' ? "Université d'Al-Azhar" : 'Al-Azhar University'),
      languages:
        props.teacher3Languages ||
        (locale === 'ar' ? 'العربية، الإنجليزية' : locale === 'fr' ? 'Arabe, Anglais' : 'Arabic, English'),
      slug: 'hamada-attia-nady',
      ijazat: [
        props.teacher3Ijazah1 ||
          (locale === 'ar' ? 'شهادة تحقيق التراث من معهد المخطوطات' : locale === 'fr' ? 'Certificat de manuscrits' : 'Manuscript editing certificate'),
        props.teacher3Ijazah2 ||
          (locale === 'ar' ? 'تدريس العربية لغير الناطقين بها' : locale === 'fr' ? "Enseignement de l'arabe FLE" : 'Teaching Arabic to non-natives license'),
      ],
      image: resolveOptimizedImage(props.teacher3Image, '/images/teacher_hamada_attia.webp'),
    },
  ];

  return (
    <section className="relative bg-[#122038] text-[#F2ECD8] py-12 md:py-16 border-b border-[#D4A843]/25 dark-pattern-overlay overflow-hidden">
      <div className="pf-wrap relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="text-center mb-8"
        >
          <p className={`pf-type-caption uppercase tracking-[0.18em] text-[#D4A843] font-bold mb-2 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {props.tagOverride || t('spotlight')}
          </p>
          <h2 className={`pf-type-h2 text-[#FDFAF3] mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {props.titleOverride || t('title')}
          </h2>
          <p className={`pf-type-lead text-[#F2ECD8] mx-auto pf-measure ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {props.subtitleOverride || t('subtitle')}
          </p>
        </motion.div>

        <div className="space-y-6 text-start mb-8">
          {teachers.map((teacher, idx) => (
            <motion.article
              key={teacher.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group bg-[#FDFAF3] text-[#091521] border border-[#D4A843]/35 hover:border-[#D4A843] rounded-3xl overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.22)] hover:-translate-y-1.5 hover:shadow-[0_22px_54px_rgba(0,0,0,0.34)] transition-all duration-300 flex flex-col lg:flex-row items-stretch"
            >
              <div className="lg:w-72 shrink-0 bg-[#091521] flex flex-col">
                <div className="overflow-hidden bg-[#091521]">
                  <Image
                    fetchPriority="low"
                    src={teacher.image}
                    alt={teacher.name}
                    width={480}
                    height={384}
                    sizes="(max-width: 1024px) 92vw, 288px"
                    quality={75}
                    className="w-full h-56 lg:h-60 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="bg-[#091521] text-[#FDFAF3] p-5 border-t border-[#D4A843]/30 flex-1 flex flex-col justify-center">
                  <h3 className={`pf-type-h3 text-[#FDFAF3] mb-1 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {teacher.name}
                  </h3>
                  <p className={`pf-type-caption text-[#D4A843] font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    {teacher.title}
                  </p>
                </div>
              </div>

              <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-4 min-w-0">
                <div className="space-y-3.5">
                  <dl className={`grid grid-cols-1 sm:grid-cols-3 gap-3.5 pb-3.5 border-b border-[#7A5C12]/15 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                    <div className="min-w-0">
                      <dt className="pf-type-micro uppercase tracking-wider text-[#7A5C12] font-bold mb-1">
                        {t('specialty')}
                      </dt>
                      <dd className="pf-type-caption font-semibold text-[#091521]">
                        {teacher.specialty}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="pf-type-micro uppercase tracking-wider text-[#7A5C12] font-bold mb-1">
                        {t('degrees')}
                      </dt>
                      <dd className="pf-type-caption font-semibold text-[#091521]">
                        {teacher.education}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="pf-type-micro uppercase tracking-wider text-[#7A5C12] font-bold mb-1">
                        {t('languages')}
                      </dt>
                      <dd className="pf-type-caption font-semibold text-[#091521]">
                        {teacher.languages}
                      </dd>
                    </div>
                  </dl>

                  <div className="p-3.5 rounded-2xl bg-[#F2ECD8] border border-[#7A5C12]/25">
                    <p className={`pf-type-caption text-[#7A5C12] font-bold mb-1.5 flex items-center gap-2 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t('ijaza')}</span>
                    </p>
                    <ul className={`space-y-1 pf-type-caption pf-measure text-[#091521] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                      {teacher.ijazat.map((ijaza, i) => (
                        <li key={i}>{ijaza}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <Link
                    href={localePath(locale, `/teachers/${teacher.slug}`)}
                    className={`pf-control btn-gold rounded-full whitespace-nowrap w-full sm:w-auto ${isRtl ? 'font-cairo' : 'font-dm'}`}
                  >
                    {isRtl ? 'عرض السيرة الذاتية' : locale === 'fr' ? 'Voir le profil' : 'View Profile'}
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center">
          <Link
            href={localePath(locale, '/teachers')}
            className={`pf-control rounded-full border border-[#D4A843] bg-[#091521] text-[#FDFAF3] hover:bg-[#D4A843] hover:text-[#091521] transition-colors whitespace-nowrap ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {props.viewAllOverride || t('viewAll')}
          </Link>
        </div>
      </div>
    </section>
  );
}
