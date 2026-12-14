'use client';

import React from 'react';
import Link from '@/components/ui/PublicLink';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, ArrowLeft, BookOpen } from 'lucide-react';
import { localePath } from '@/lib/seo';
import { resolveOptimizedImage } from '@/lib/images';

export default function LatestArticles({
  tagOverride,
  titleOverride,
  subtitleOverride,
  btnViewAllOverride,
  article1Tag,
  article1Title,
  article1Desc,
  article1Date,
  article1Image,
  article2Tag,
  article2Title,
  article2Desc,
  article2Date,
  article2Image,
}: {
  tagOverride?: string;
  titleOverride?: string;
  subtitleOverride?: string;
  btnViewAllOverride?: string;
  article1Tag?: string;
  article1Title?: string;
  article1Desc?: string;
  article1Author?: string;
  article1Date?: string;
  article1Image?: string;
  article2Tag?: string;
  article2Title?: string;
  article2Desc?: string;
  article2Author?: string;
  article2Date?: string;
  article2Image?: string;
}) {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const content = {
    ar: {
      tag: 'المقالات والأبحاث الأكاديمية',
      title: 'دراسات بأقلام علمائنا',
      desc: 'باقة من البحوث والمقالات المحكمة التي تعالج مسائل علمية دقيقة في العلوم الشرعية واللسانيات العربية والتاريخ الإسلامي.',
      readTime: 'دقائق',
      btnRead: 'اقرأ المقال',
      btnAll: 'المدونة الأكاديمية',
      articles: [
        {
          slug: 'history-of-quranic-recitations',
          category: 'علوم القرآن',
          title: 'تاريخ القراءات القرآنية',
          excerpt: 'تواتر القراءات العشر ومناهج الأئمة القراء.',
          date: '28 مايو 2026',
          readTime: 8,
          image: '/images/article_qiraat.webp',
        },
        {
          slug: 'practice-of-madinah-maliki-fiqh',
          category: 'أصول الفقه',
          title: 'عمل أهل المدينة في الفقه',
          excerpt: 'منهج الإمام مالك في الاحتجاج بعمل أهل المدينة.',
          date: '15 مايو 2026',
          readTime: 12,
          image: '/images/article_madinah.webp',
        },
        {
          slug: 'basra-kufa-grammatical-schools',
          category: 'اللسانيات',
          title: 'النحو بين البصرة والكوفة',
          excerpt: 'أصول الخلاف النحوي بين سيبويه والكسائي.',
          date: '2 مايو 2026',
          readTime: 10,
          image: '/images/article_grammar.webp',
        },
        {
          slug: 'ashari-maturidi-theology-methodology',
          category: 'العقيدة',
          title: 'منهج الأشاعرة والماتريدية',
          excerpt: 'التوفيق بين العقل والنقل عند أهل السنة.',
          date: '20 أبريل 2026',
          readTime: 11,
          image: '/images/article_theology.webp',
        },
        {
          slug: 'al-ghazali-integration-of-logic-usul',
          category: 'علم المنطق',
          title: 'المنطق عند الإمام الغزالي',
          excerpt: 'كيف أدمج الغزالي المنطق في أصول الفقه.',
          date: '8 أبريل 2026',
          readTime: 9,
          image: '/images/article_logic.webp',
        },
        {
          slug: 'al-jurjani-theory-of-structure-nazhm',
          category: 'البلاغة',
          title: 'نظرية النظم عند الجرجاني',
          excerpt: 'دلائل الإعجاز والترابط النحوي في القرآن.',
          date: '25 مارس 2026',
          readTime: 14,
          image: '/images/article_rhetoric.webp',
        },
      ],
    },
    en: {
      tag: 'ACADEMIC ARTICLES',
      title: 'Scholarly Research',
      desc: 'Explore rigorous essays and research papers covering jurisprudence, classical Arabic linguistics, and Islamic intellectual history.',
      readTime: 'min read',
      btnRead: 'Read Article',
      btnAll: 'View Academic Blog',
      articles: [
        {
          slug: 'history-of-quranic-recitations',
          category: 'Quranic Sciences',
          title: 'History of Quranic Qira\'at',
          excerpt: 'Transmission of the Ten Qira\'at and their chains.',
          date: 'May 28, 2026',
          readTime: 8,
          image: '/images/article_qiraat.webp',
        },
        {
          slug: 'practice-of-madinah-maliki-fiqh',
          category: 'Jurisprudence',
          title: 'Practice of Madinah in Fiqh',
          excerpt: 'Imam Malik\'s legal method using Madinah practice.',
          date: 'May 15, 2026',
          readTime: 12,
          image: '/images/article_madinah.webp',
        },
        {
          slug: 'basra-kufa-grammatical-schools',
          category: 'Linguistics',
          title: 'Basra vs Kufa Grammar',
          excerpt: 'Core syntax debates between Sibawayh and Al-Kisa\'i.',
          date: 'May 02, 2026',
          readTime: 10,
          image: '/images/article_grammar.webp',
        },
        {
          slug: 'ashari-maturidi-theology-methodology',
          category: 'Islamic Creed',
          title: 'Ash\'ari & Maturidi Method',
          excerpt: 'Reconciling intellect and revelation in Sunni creed.',
          date: 'Apr 20, 2026',
          readTime: 11,
          image: '/images/article_theology.webp',
        },
        {
          slug: 'al-ghazali-integration-of-logic-usul',
          category: 'Islamic Logic',
          title: 'Al-Ghazali on Usul Logic',
          excerpt: 'How Al-Mustasfa framed logic for Islamic law.',
          date: 'Apr 08, 2026',
          readTime: 9,
          image: '/images/article_logic.webp',
        },
        {
          slug: 'al-jurjani-theory-of-structure-nazhm',
          category: 'Rhetoric',
          title: 'Al-Jurjani\'s Nazhm Theory',
          excerpt: 'Grammar and meaning in Quranic eloquence.',
          date: 'Mar 25, 2026',
          readTime: 14,
          image: '/images/article_rhetoric.webp',
        },
      ],
    },
    fr: {
      tag: 'ARTICLES ACADÉMIQUES',
      title: 'Études Académiques',
      desc: 'Une sélection de recherches rédigées par nos professeurs pour traiter des questions précises en sciences islamiques et linguistiques.',
      readTime: 'min',
      btnRead: 'Lire l\'article',
      btnAll: 'Blog Académique',
      articles: [
        {
          slug: 'history-of-quranic-recitations',
          category: 'Sciences du Coran',
          title: 'Histoire des Qira\'at',
          excerpt: 'Transmission des dix lectures et chaînes d\'Isnad.',
          date: '28 Mai 2026',
          readTime: 8,
          image: '/images/article_qiraat.webp',
        },
        {
          slug: 'practice-of-madinah-maliki-fiqh',
          category: 'Jurisprudence',
          title: 'Pratique de Médine',
          excerpt: 'La méthode juridique de l\'Imam Malik.',
          date: '15 Mai 2026',
          readTime: 12,
          image: '/images/article_madinah.webp',
        },
        {
          slug: 'basra-kufa-grammatical-schools',
          category: 'Linguistique',
          title: 'Bassora face à Koufa',
          excerpt: 'Les grands débats de grammaire arabe classique.',
          date: '02 Mai 2026',
          readTime: 10,
          image: '/images/article_grammar.webp',
        },
        {
          slug: 'ashari-maturidi-theology-methodology',
          category: 'Dogme',
          title: 'Méthode Ash\'arite',
          excerpt: 'Raison et révélation dans la théologie sunnite.',
          date: '20 Avr 2026',
          readTime: 11,
          image: '/images/article_theology.webp',
        },
        {
          slug: 'al-ghazali-integration-of-logic-usul',
          category: 'Logique',
          title: 'Al-Ghazali et la Logique',
          excerpt: 'L\'intégration de la logique dans Al-Mustasfa.',
          date: '08 Avr 2026',
          readTime: 9,
          image: '/images/article_logic.webp',
        },
        {
          slug: 'al-jurjani-theory-of-structure-nazhm',
          category: 'Rhétorique',
          title: 'Théorie du Nazhm',
          excerpt: 'Syntaxe et éloquence coranique chez Al-Jurjani.',
          date: '25 Mar 2026',
          readTime: 14,
          image: '/images/article_rhetoric.webp',
        },
      ],
    },
  };

  const activeContent = content[locale as keyof typeof content] || content.en;

  const articlesToRender = [...activeContent.articles];
  if (articlesToRender[0]) {
    articlesToRender[0] = {
      ...articlesToRender[0],
      category: article1Tag || articlesToRender[0].category,
      title: article1Title || articlesToRender[0].title,
      excerpt: article1Desc || articlesToRender[0].excerpt,
      date: article1Date || articlesToRender[0].date,
      image: resolveOptimizedImage(article1Image || articlesToRender[0].image),
    };
  }
  if (articlesToRender[1]) {
    articlesToRender[1] = {
      ...articlesToRender[1],
      category: article2Tag || articlesToRender[1].category,
      title: article2Title || articlesToRender[1].title,
      excerpt: article2Desc || articlesToRender[1].excerpt,
      date: article2Date || articlesToRender[1].date,
      image: resolveOptimizedImage(article2Image || articlesToRender[1].image),
    };
  }

  return (
    <section className="bg-white py-16 lg:py-20 relative z-10 border-b border-gold-muted/15 overflow-hidden text-midnight">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-ivory/25 to-parchment/35 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:60px_60px] opacity-[0.02] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className={`inline-flex items-center gap-2 bg-navy/10 border border-navy/15 rounded-full px-4 py-1 mb-4 pf-type-micro uppercase tracking-widest font-bold text-[#091521] ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            <BookOpen size={14} className="text-[#7A5C12]" aria-hidden="true" />
            {tagOverride || activeContent.tag}
          </span>
          <h2 className={`pf-type-h2 text-midnight font-bold max-w-2xl mx-auto mb-4 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
            {titleOverride || activeContent.title}
          </h2>
          <p className={`pf-type-body pf-measure mx-auto text-[#3A332A] font-normal ${isRtl ? 'font-noto' : 'font-lora'}`}>
            {subtitleOverride || activeContent.desc}
          </p>
        </motion.div>

        {/* Articles Grid — preserved 3-column layout with motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {articlesToRender.map((article, idx) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
              className="flex flex-col bg-white rounded-3xl border border-gold-muted/20 overflow-hidden shadow-[0_12px_40px_rgba(139,115,85,0.06)] hover:shadow-[0_20px_50px_rgba(139,115,85,0.14)] hover:-translate-y-2 hover:border-gold/45 group transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden bg-[#091521]">
                <Image
                  fetchPriority="low"
                  src={resolveOptimizedImage(article.image)}
                  alt={article.title}
                  width={640}
                  height={400}
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 30vw"
                  quality={75}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/30 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
                <span className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'} bg-white/90 backdrop-blur-sm border border-gold-muted/20 text-[#091521] font-bold pf-type-micro uppercase tracking-wider px-3 py-1 rounded-full ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  {article.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1">
                {/* Meta info */}
                <div className={`flex items-center gap-4 pf-type-micro text-[#4A4035] mb-2.5 font-semibold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} className="text-[#7A5C12]" aria-hidden="true" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} className="text-[#7A5C12]" aria-hidden="true" />
                    {article.readTime} {activeContent.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className={`pf-type-h3 text-midnight font-bold mb-2 group-hover:text-[#7A5C12] transition-colors duration-200 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {article.title}
                </h3>

                {/* Concise Excerpt (14px card body) */}
                <p className={`pf-type-caption text-[#3A332A] mb-4 flex-1 font-normal ${isRtl ? 'font-noto' : 'font-lora'}`}>
                  {article.excerpt}
                </p>

                {/* Read Link */}
                <div className="pt-3.5 border-t border-gold-muted/15 mt-auto">
                  <Link
                    href={localePath(locale, `/blog/${article.slug}`)}
                    className={`pf-control rounded-full border border-gold-muted/30 bg-[#FDFAF3] text-[#091521] hover:border-gold hover:text-[#7A5C12] transition-all duration-200 ${isRtl ? 'font-cairo' : 'font-dm'}`}
                  >
                    <span>{activeContent.btnRead}</span>
                    {isRtl ? (
                      <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
                    ) : (
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    )}
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Academic Blog */}
        <div className="text-center">
          <Link
            href={localePath(locale, '/blog')}
            className="btn-gold pf-control rounded-full uppercase tracking-wider font-bold shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group"
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>{btnViewAllOverride || activeContent.btnAll}</span>
            <span className={`transition-transform duration-300 ${isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} aria-hidden="true">
              {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
