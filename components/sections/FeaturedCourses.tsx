'use client';

import React from 'react';
import Link from '@/components/ui/PublicLink';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Award, Scale, Languages, Shield, Compass, Feather, ArrowRight, ArrowLeft } from 'lucide-react';
import { localePath } from '@/lib/seo';
import { resolveOptimizedImage } from '@/lib/images';

export default function FeaturedCourses({
  tagOverride,
  titleOverride,
  descOverride,
  btnAllOverride,
  course1Title,
  course1Tag,
  course1Desc,
  course1Duration,
  course1Level,
  course1Syllabus,
  course2Title,
  course2Tag,
  course2Desc,
  course2Duration,
  course2Level,
  course2Syllabus,
  course3Title,
  course3Tag,
  course3Desc,
  course3Duration,
  course3Level,
  course3Syllabus,
}: {
  tagOverride?: string;
  titleOverride?: string;
  descOverride?: string;
  btnAllOverride?: string;
  course1Title?: string;
  course1Tag?: string;
  course1Desc?: string;
  course1Duration?: string;
  course1Level?: string;
  course1Syllabus?: string;
  course2Title?: string;
  course2Tag?: string;
  course2Desc?: string;
  course2Duration?: string;
  course2Level?: string;
  course2Syllabus?: string;
  course3Title?: string;
  course3Tag?: string;
  course3Desc?: string;
  course3Duration?: string;
  course3Level?: string;
  course3Syllabus?: string;
}) {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const content = {
    ar: {
      tag: 'المقررات الدراسية المميزة',
      title: 'منهاج أصيل للعلوم الشرعية',
      desc: 'باقة مختارة من المتون والعلوم التأسيسية المصممة لبناء ملكة علمية رصينة وفهم عميق للتراث الإسلامي واللسان العربي.',
      statDuration: 'المدة',
      statText: 'المقرر',
      statLevel: 'المستوى',
      quranTitle: 'القرآن والتجويد',
      quranTag: 'الأساس والمبتدأ',
      quranDesc: 'تصحيح التلاوة والحفظ بالسند وأحكام التجويد.',
      quranPath: 'مسار القرآن',
      quranDuration: '40 ساعة',
      quranText: 'روايتان',
      quranLevel: 'تأسيسي',
      fiqhTitle: 'الفقه الإسلامي',
      fiqhTag: 'العبادات والمعاملات',
      fiqhDesc: 'تفقه متدرج على مذهب معتبر عبر المتون.',
      fiqhPath: 'العلوم الشرعية',
      fiqhDuration: '48 ساعة',
      fiqhText: 'متون معتمدة',
      fiqhLevel: 'تأصيلي',
      arabicTitle: 'النحو والصرف',
      arabicTag: 'مفتاح فهم الوحيين',
      arabicDesc: 'دراسة الآجرومية وقطر الندى ومتن البناء.',
      arabicPath: 'اللغة العربية',
      arabicDuration: '50 ساعة',
      arabicText: 'الآجرومية',
      arabicLevel: 'تمكيني',
      aqidahTitle: 'العقيدة الإسلامية',
      aqidahTag: 'أصول الدين واليقين',
      aqidahDesc: 'تأصيل عقيدة أهل السنة عبر المتون المعتمدة.',
      aqidahPath: 'العلوم الشرعية',
      aqidahDuration: '36 ساعة',
      aqidahText: 'الجوهرة',
      aqidahLevel: 'تأصيلي',
      logicTitle: 'علم المنطق',
      logicTag: 'آلة العلوم وصون الفكر',
      logicDesc: 'دراسة السلم المنورق وضبط الاستدلال العقلي.',
      logicPath: 'العلوم الشرعية',
      logicDuration: '30 ساعة',
      logicText: 'السلم',
      logicLevel: 'متقدم',
      litTitle: 'الأدب والبلاغة',
      litTag: 'جماليات اللسان العربي',
      litDesc: 'تذوق بلاغة القرآن والمعلقات لبناء الملكة.',
      litPath: 'اللغة العربية',
      litDuration: '45 ساعة',
      litText: 'المعلقات',
      litLevel: 'تذوقي',
      btnBook: 'تفاصيل المقرر',
      btnAll: 'جميع البرامج الدراسية',
    },
    en: {
      tag: 'FEATURED COURSES',
      title: 'Scholarly Curriculums',
      desc: 'A handpicked selection of primary texts and foundational sciences designed to build strong intellectual roots and command over Islamic heritage.',
      statDuration: 'Duration',
      statText: 'Syllabus',
      statLevel: 'Level',
      quranTitle: 'Quran & Tajweed',
      quranTag: 'Core Foundation',
      quranDesc: 'Recitation and memorization under Isnad.',
      quranPath: 'Quranic Path',
      quranDuration: '40 Hrs',
      quranText: '2 Recitations',
      quranLevel: 'Core',
      fiqhTitle: 'Islamic Fiqh',
      fiqhTag: 'Worship & Law',
      fiqhDesc: 'Structured study across recognized schools.',
      fiqhPath: 'Islamic Studies',
      fiqhDuration: '48 Hrs',
      fiqhText: 'Core Manuals',
      fiqhLevel: 'Academic',
      arabicTitle: 'Grammar & Syntax',
      arabicTag: 'Key to Sacred Texts',
      arabicDesc: 'Master Al-Ajurrumiyyah and morphology rules.',
      arabicPath: 'Classical Arabic',
      arabicDuration: '50 Hrs',
      arabicText: 'Ajurrumiyyah',
      arabicLevel: 'Essential',
      aqidahTitle: 'Islamic Creed',
      aqidahTag: 'Core Theology',
      aqidahDesc: 'Study authentic Sunni creed via primary texts.',
      aqidahPath: 'Islamic Studies',
      aqidahDuration: '36 Hrs',
      aqidahText: 'Jawharah',
      aqidahLevel: 'Theology',
      logicTitle: 'Islamic Logic',
      logicTag: 'Intellectual Tools',
      logicDesc: 'Study Al-Sullam to refine structured reasoning.',
      logicPath: 'Islamic Studies',
      logicDuration: '30 Hrs',
      logicText: 'Munawraq',
      logicLevel: 'Advanced',
      litTitle: 'Arabic Rhetoric',
      litTag: 'Classical Eloquence',
      litDesc: 'Explore Quranic Balaghah and classical prose.',
      litPath: 'Classical Arabic',
      litDuration: '45 Hrs',
      litText: 'Mu’allaqat',
      litLevel: 'Literary',
      btnBook: 'Course Details',
      btnAll: 'View All Academic Paths',
    },
    fr: {
      tag: 'COURS D\'ÉLITE',
      title: 'Programmes Structurés',
      desc: 'Une sélection rigoureuse de textes classiques et de sciences fondamentales conçus pour asseoir vos bases théoriques et linguistiques.',
      statDuration: 'Durée',
      statText: 'Manuel',
      statLevel: 'Niveau',
      quranTitle: 'Coran & Tajwid',
      quranTag: 'Fondation Ultime',
      quranDesc: 'Récitation et mémorisation sous Isnad certifié.',
      quranPath: 'Parcours Coran',
      quranDuration: '40 h',
      quranText: '2 Récitations',
      quranLevel: 'Base',
      fiqhTitle: 'Fiqh Islamique',
      fiqhTag: 'Pratique & Droit',
      fiqhDesc: 'Étude structurée des manuels de référence.',
      fiqhPath: 'Sciences Islamiques',
      fiqhDuration: '48 h',
      fiqhText: 'Manuels Agréés',
      fiqhLevel: 'Académique',
      arabicTitle: 'Grammaire Arabe',
      arabicTag: 'Clé des Textes',
      arabicDesc: 'Maîtrisez la syntaxe et la conjugaison classique.',
      arabicPath: 'Langue Arabe',
      arabicDuration: '50 h',
      arabicText: 'Ajurrumiyyah',
      arabicLevel: 'Clé',
      aqidahTitle: 'Dogme Islamique',
      aqidahTag: 'Théologie Sunnite',
      aqidahDesc: 'Étude des textes classiques de croyance sunnite.',
      aqidahPath: 'Sciences Islamiques',
      aqidahDuration: '36 h',
      aqidahText: 'Jawharah',
      aqidahLevel: 'Dogmatique',
      logicTitle: 'Logique Islamique',
      logicTag: 'Outils Scolastiques',
      logicDesc: 'Étudiez le Sullam pour affiner le raisonnement.',
      logicPath: 'Sciences Islamiques',
      logicDuration: '30 h',
      logicText: 'Munawraq',
      logicLevel: 'Avancé',
      litTitle: 'Rhétorique Arabe',
      litTag: 'Esthétique Classique',
      litDesc: 'Découvrez la Balagha et la poésie classique.',
      litPath: 'Langue Arabe',
      litDuration: '45 h',
      litText: 'Mu’allaqat',
      litLevel: 'Littéraire',
      btnBook: 'Voir le cours',
      btnAll: 'Voir tous les parcours',
    },
  };

  const activeContent = content[locale as keyof typeof content] || content.en;

  const courses = [
    {
      image: resolveOptimizedImage('/images/course_quran.webp'),
      icon: <Award className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />,
      title: course1Title || activeContent.quranTitle,
      tagline: course1Tag || activeContent.quranTag,
      desc: course1Desc || activeContent.quranDesc,
      path: activeContent.quranPath,
      slug: 'quran-tajweed',
      stats: [
        { label: activeContent.statDuration, value: course1Duration || activeContent.quranDuration },
        { label: activeContent.statText, value: course1Syllabus || activeContent.quranText },
        { label: activeContent.statLevel, value: course1Level || activeContent.quranLevel },
      ],
    },
    {
      image: resolveOptimizedImage('/images/course_fiqh.webp'),
      icon: <Scale className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />,
      title: course2Title || activeContent.fiqhTitle,
      tagline: course2Tag || activeContent.fiqhTag,
      desc: course2Desc || activeContent.fiqhDesc,
      path: activeContent.fiqhPath,
      slug: 'islamic-fiqh',
      stats: [
        { label: activeContent.statDuration, value: course2Duration || activeContent.fiqhDuration },
        { label: activeContent.statText, value: course2Syllabus || activeContent.fiqhText },
        { label: activeContent.statLevel, value: course2Level || activeContent.fiqhLevel },
      ],
    },
    {
      image: resolveOptimizedImage('/images/course_arabic.webp'),
      icon: <Languages className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />,
      title: course3Title || activeContent.arabicTitle,
      tagline: course3Tag || activeContent.arabicTag,
      desc: course3Desc || activeContent.arabicDesc,
      path: activeContent.arabicPath,
      slug: 'arabic-grammar',
      stats: [
        { label: activeContent.statDuration, value: course3Duration || activeContent.arabicDuration },
        { label: activeContent.statText, value: course3Syllabus || activeContent.arabicText },
        { label: activeContent.statLevel, value: course3Level || activeContent.arabicLevel },
      ],
    },
    {
      image: resolveOptimizedImage('/images/course_aqidah.webp'),
      icon: <Shield className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />,
      title: activeContent.aqidahTitle,
      tagline: activeContent.aqidahTag,
      desc: activeContent.aqidahDesc,
      path: activeContent.aqidahPath,
      slug: 'islamic-creed',
      stats: [
        { label: activeContent.statDuration, value: activeContent.aqidahDuration },
        { label: activeContent.statText, value: activeContent.aqidahText },
        { label: activeContent.statLevel, value: activeContent.aqidahLevel },
      ],
    },
    {
      image: resolveOptimizedImage('/images/course_logic.webp'),
      icon: <Compass className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />,
      title: activeContent.logicTitle,
      tagline: activeContent.logicTag,
      desc: activeContent.logicDesc,
      path: activeContent.logicPath,
      slug: 'islamic-logic',
      stats: [
        { label: activeContent.statDuration, value: activeContent.logicDuration },
        { label: activeContent.statText, value: activeContent.logicText },
        { label: activeContent.statLevel, value: activeContent.logicLevel },
      ],
    },
    {
      image: resolveOptimizedImage('/images/course_literature.webp'),
      icon: <Feather className="w-5 h-5 text-[#7A5C12]" aria-hidden="true" />,
      title: activeContent.litTitle,
      tagline: activeContent.litTag,
      desc: activeContent.litDesc,
      path: activeContent.litPath,
      slug: 'arabic-literature',
      stats: [
        { label: activeContent.statDuration, value: activeContent.litDuration },
        { label: activeContent.statText, value: activeContent.litText },
        { label: activeContent.statLevel, value: activeContent.litLevel },
      ],
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-20 relative z-10 border-b border-gold-muted/15">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fcfbf7] to-white pointer-events-none" aria-hidden="true" />
      {/* Repeating background pattern watermark */}
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:80px_80px] opacity-[0.035] pointer-events-none" aria-hidden="true" />

      {/* Decorative top gold line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold-hi/35 to-transparent" aria-hidden="true" />

      <div className="pf-wrap relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span
            className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-3 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {tagOverride || activeContent.tag}
          </span>
          <h2
            className={`pf-type-h2 text-midnight font-bold max-w-2xl mx-auto mb-4 ${
              isRtl ? 'font-amiri' : 'font-cormorant'
            }`}
          >
            {titleOverride || activeContent.title}
          </h2>
          <p
            className={`pf-type-body pf-measure mx-auto text-[#3A332A] font-normal ${
              isRtl ? 'font-noto' : 'font-lora'
            }`}
          >
            {descOverride || activeContent.desc}
          </p>
        </motion.div>

        {/* Courses Grid — preserved 3-column luxury showcase with motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
              className="bg-white border border-gold-muted/20 rounded-3xl p-0 shadow-[0_8px_30px_rgba(139,115,85,0.1)] hover:border-gold hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(139,115,85,0.18)] transition-all duration-500 relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Top Accent Gold Bar */}
              <div className="absolute top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20 opacity-80 group-hover:opacity-100 transition-opacity duration-300 z-20" aria-hidden="true" />

              {/* Watermark in background */}
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[url('/images/pattern-8star.svg')] bg-contain bg-no-repeat opacity-[0.02] group-hover:opacity-[0.06] transition-all duration-700 pointer-events-none" aria-hidden="true" />

              <div>
                {/* Course Header Image Frame */}
                <div className="relative h-48 w-full overflow-hidden rounded-t-[1.4rem] bg-[#091521]">
                  <Image
                    fetchPriority="low"
                    src={course.image}
                    alt={course.title}
                    width={640}
                    height={384}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 30vw"
                    quality={75}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-midnight/20 to-transparent pointer-events-none" aria-hidden="true" />

                  {/* Badge Overlay (frosted midnight glass) */}
                  <span className="absolute top-4 left-4 rtl:left-auto rtl:right-4 pf-type-micro uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-gold-hi/35 bg-[#091521]/80 backdrop-blur-md text-[#D4A843] font-dm z-10">
                    {course.path}
                  </span>
                </div>

                {/* Card Content wrapper */}
                <div className="p-5">
                  {/* Icon & Title row */}
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <h3
                      className={`pf-type-h3 line-clamp-2 min-h-[2.6em] min-w-0 break-words text-midnight font-bold group-hover:text-[#7A5C12] transition-colors duration-300 ${
                        isRtl ? 'font-amiri' : 'font-cormorant'
                      }`}
                    >
                      {course.title}
                    </h3>
                    <div className="p-2 bg-gold-muted/10 rounded-xl border border-gold-muted/20 shrink-0 transition-transform duration-300 group-hover:scale-110">
                      {course.icon}
                    </div>
                  </div>

                  {/* Tagline */}
                  <span
                    className={`block pf-type-micro text-[#7A5C12] font-semibold mb-2.5 uppercase tracking-wider ${
                      isRtl ? 'font-cairo' : 'font-dm'
                    }`}
                  >
                    {course.tagline}
                  </span>

                  {/* Concise Description (14px card body) */}
                  <p
                    className={`pf-type-caption text-[#3A332A] mb-4 line-clamp-3 break-words font-normal ${
                      isRtl ? 'font-noto' : 'font-lora'
                    }`}
                  >
                    {course.desc}
                  </p>

                  {/* Syllabus Stats Metadata Section */}
                  <div className="grid grid-cols-3 gap-2 py-2.5 px-2 border-t border-b border-gold-muted/20 text-center bg-[#FDFAF3] rounded-xl">
                    {course.stats.map((stat, sIdx) => (
                      <div key={sIdx} className="space-y-0.5">
                        <span className="block pf-type-micro uppercase tracking-wider text-[#4A4035] font-semibold font-dm">
                          {stat.label}
                        </span>
                        <span className={`block pf-type-caption text-[#7A5C12] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Center inside Card */}
              <div className="px-5 pb-5 flex items-center justify-between gap-4">
                <Link
                  href={localePath(locale, `/programs/${course.slug}`)}
                  className={`pf-control whitespace-nowrap rounded-full border border-gold-muted/30 bg-[#FDFAF3] text-midnight hover:border-gold hover:text-[#7A5C12] transition-all duration-300 ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  <span>{isRtl ? 'التفاصيل' : locale === 'fr' ? 'Détails' : 'Details'}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  )}
                </Link>

                <div className="hidden xl:flex w-10 h-10 items-center justify-center select-none pointer-events-none shrink-0">
                  <Image
                    fetchPriority="low"
                    src="/logo-new.webp"
                    alt=""
                    aria-hidden="true"
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Section Footer CTA */}
        <div className="mt-12 text-center">
          <Link
            href={localePath(locale, '/programs')}
            className="btn-gold pf-control rounded-full uppercase tracking-wider font-bold shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
          >
            <span>{btnAllOverride || activeContent.btnAll}</span>
            <span aria-hidden="true">{isRtl ? '←' : '→'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
