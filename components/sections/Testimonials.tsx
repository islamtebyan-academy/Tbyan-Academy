'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials({
  tagOverride,
  titleOverride,
  subtitleOverride,
  testimonial1Name,
  testimonial1Role,
  testimonial1Persona,
  testimonial1Quote,
  testimonial2Name,
  testimonial2Role,
  testimonial2Persona,
  testimonial2Quote,
  testimonial3Name,
  testimonial3Role,
  testimonial3Persona,
  testimonial3Quote,
  testimonialsList,
}: {
  tagOverride?: string;
  titleOverride?: string;
  subtitleOverride?: string;
  testimonial1Name?: string;
  testimonial1Role?: string;
  testimonial1Persona?: string;
  testimonial1Quote?: string;
  testimonial2Name?: string;
  testimonial2Role?: string;
  testimonial2Persona?: string;
  testimonial2Quote?: string;
  testimonial3Name?: string;
  testimonial3Role?: string;
  testimonial3Persona?: string;
  testimonial3Quote?: string;
  testimonialsList?: Array<{
    name?: string;
    role?: string;
    persona?: string;
    quote?: string;
  }>;
}) {
  const t = useTranslations('Testimonials');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const mockTestimonials = [
    {
      quote: testimonial1Quote || (isRtl
        ? 'العثور على معلم يفهم تجويد القرآن والسياق ثنائي اللغة لأطفالي غير حياتنا. الحصص تفاعلية وأطفالي ينتظرونها بشوق كل أسبوع.'
        : 'Finding a teacher who understands both Quranic Tajweed and my children\'s bilingual context has been life-changing. My kids look forward to every lesson.'),
      name: testimonial1Name || (isRtl ? 'أميرة خليل' : 'Amira Khalil'),
      role: testimonial1Role || (isRtl ? 'لندن، المملكة المتحدة' : 'London, UK'),
      persona: testimonial1Persona || (isRtl ? 'ولية أمر' : 'Parent & Professional'),
    },
    {
      quote: testimonial2Quote || (isRtl
        ? 'المنهج الأكاديمي لتعليم قواعد العربية الفصحى استثنائي. المادة دقيقة ومنظمة والتعليم فردي تفاعلي يختلف عن التطبيقات التقليدية.'
        : 'The academic approach to classical Arabic grammar here is exceptional. It is tailored, thorough, and structured, unlike typical language apps.'),
      name: testimonial2Name || (isRtl ? 'يوسف أحمد' : 'Yusuf Ahmad'),
      role: testimonial2Role || (isRtl ? 'تورونتو، كندا' : 'Toronto, Canada'),
      persona: testimonial2Persona || (isRtl ? 'مهندس برمجيات' : 'Software Developer'),
    },
    {
      quote: testimonial3Quote || (isRtl
        ? 'إتقان التجويد ودراسة التفسير مع علماء الأزهر في دروس فردية عمق فهمي لكتاب الله. جودة التعليم ترقى لأعلى المستويات الأكاديمية.'
        : 'Perfecting my Tajweed and studying Tafsir with Al-Azhar scholars 1-on-1 has deeply strengthened my connection to the Mushaf. Truly elite instruction.'),
      name: testimonial3Name || (isRtl ? 'فاطمة منصور' : 'Fatima Mansour'),
      role: testimonial3Role || (isRtl ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia'),
      persona: testimonial3Persona || (isRtl ? 'طالبة دراسات عليا' : 'Postgraduate Student'),
    },
    {
      quote: isRtl
        ? 'بصفتي ولي أمر في نيو جيرسي، وفرت لي تبيان معلما أزهريا يتواصل مع أطفالي بسلاسة، وتقدمهم في مخارج الحروف مذهل حقا.'
        : 'As a parent in New Jersey, Islam Tebyan matched my children with an Azhari tutor who connects effortlessly. Their pronunciation progress is remarkable.',
      name: isRtl ? 'د. طارق ياسين' : 'Dr. Tariq Yassin',
      role: isRtl ? 'نيو جيرسي، أمريكا' : 'New Jersey, USA',
      persona: isRtl ? 'طبيب قلب ووالد' : 'Cardiologist & Parent',
    },
    {
      quote: isRtl
        ? 'دراسة النصوص الفقهية باللغتين الفرنسية والعربية في جلسات فردية منظمة كالحلقات الجامعية. الشيوخ علماء حقيقيون يشجعون الفهم العميق.'
        : 'Studying Islamic legal texts 1-on-1 in French and Arabic feels like a university seminar. The scholars encourage rigorous intellectual inquiry.',
      name: isRtl ? 'سارة بن جلون' : 'Sarah Benjelloun',
      role: isRtl ? 'باريس، فرنسا' : 'Paris, France',
      persona: isRtl ? 'طالبة قانون' : 'Law Student',
    },
    {
      quote: isRtl
        ? 'تنوع المناهج ومرونة الأوقات مكنتني من الموازنة بين دراستي الأكاديمية وحفظ القرآن الكريم بالتجويد الصحيح بإشراف مستمر.'
        : 'The curriculum depth and scheduling flexibility allowed me to balance postgraduate studies with memorizing the Quran with proper Tajweed.',
      name: isRtl ? 'أحمد محمود' : 'Ahmad Mahmoud',
      role: isRtl ? 'برلين، ألمانيا' : 'Berlin, Germany',
      persona: isRtl ? 'طالب دكتوراه' : 'Ph.D. Candidate',
    },
  ];

  let testimonials = (testimonialsList && testimonialsList.length > 0)
    ? testimonialsList
      .filter((test) => test.name || test.quote)
      .map((test, index) => {
        const fallback = mockTestimonials[index] || mockTestimonials[0];
        return {
          quote: test.quote || fallback.quote,
          name: test.name || fallback.name,
          role: test.role || fallback.role,
          persona: test.persona || fallback.persona,
        };
      })
    : mockTestimonials;

  if (testimonials.length < 6) {
    const needed = 6 - testimonials.length;
    const extraMocks = mockTestimonials.slice(testimonials.length, testimonials.length + needed);
    testimonials = [...testimonials, ...extraMocks];
    if (testimonials.length < 6) {
      const remaining = 6 - testimonials.length;
      testimonials = [...testimonials, ...mockTestimonials.slice(0, remaining)];
    }
  }

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [visibleCards, setVisibleCards] = React.useState(2);
  const [isPaused, setIsPaused] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1280) {
        setVisibleCards(1);
      } else {
        setVisibleCards(2);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - visibleCards);
  const safeIndex = Math.min(currentIndex, maxIndex);

  React.useEffect(() => {
    if (isPaused || maxIndex <= 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex, currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  return (
    <section className="bg-parchment py-16 lg:py-20 border-b border-gold-muted/15 relative z-10 overflow-hidden">
      {/* Repeating 8-star pattern background */}
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.02] pointer-events-none" aria-hidden="true" />

      {/* Subtle ambient light glow */}
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-gold-hi/5 blur-[160px] rounded-full pointer-events-none" aria-hidden="true" />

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
            className={`inline-block pf-type-micro uppercase tracking-widest text-[#7A5C12] font-bold mb-3 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {tagOverride || (isRtl ? 'قصص الأثر والتلقي' : 'STUDENT VOICES')}
          </span>
          <h2
            className={`pf-type-h2 text-midnight font-bold mb-4 ${
              isRtl ? 'font-amiri' : 'font-cormorant'
            }`}
          >
            {titleOverride || t('title')}
          </h2>
          <p
            className={`pf-type-body pf-measure mx-auto text-[#3A332A] font-normal ${
              isRtl ? 'font-noto' : 'font-lora'
            }`}
          >
            {subtitleOverride || t('subtitle')}
          </p>
        </motion.div>

        {/* Carousel Viewport Container */}
        <div
          className="relative overflow-hidden w-full py-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(${isRtl ? '' : '-'}${safeIndex * (100 / visibleCards)}%)`,
            }}
          >
            {testimonials.map((test, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                className="px-3 shrink-0 w-full xl:w-1/2"
              >
                <div className="bg-ivory/95 backdrop-blur-lg border border-gold-muted/20 rounded-3xl p-5 lg:p-6 hover:border-gold/60 hover:-translate-y-1.5 hover:shadow-[0_25px_55px_rgba(139,115,85,0.15)] transition-all duration-500 flex flex-col justify-between h-full shadow-[0_15px_30px_rgba(0,0,0,0.06)] group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-ivory via-ivory to-[#F8F3E6] pointer-events-none" aria-hidden="true" />
                  {/* Decorative top-accent gold line */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-muted/30 via-gold-hi to-gold-muted/30 opacity-80 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                  {/* Logo watermark background overlay */}
                  <div className="absolute right-6 bottom-6 w-24 h-24 bg-[url('/logo-new.webp')] bg-contain bg-no-repeat opacity-[0.05] group-hover:opacity-[0.1] group-hover:scale-105 transition-all duration-700 pointer-events-none z-0" aria-hidden="true" />

                  <div className="relative z-10 text-start flex flex-col justify-between h-full w-full" dir={isRtl ? 'rtl' : 'ltr'}>
                    <div>
                      {/* Editorial Quotation Mark */}
                      <div
                        aria-hidden="true"
                        className={`text-[#7A5C12]/30 font-cormorant pf-type-h1 leading-none mb-2 select-none ${isRtl ? 'text-right' : 'text-left'}`}
                      >
                        {isRtl ? '«' : '“'}
                      </div>

                      {/* Quote Text (14px card body) */}
                      <p
                        className={`pf-type-caption pf-measure text-[#1C1C1E] mb-4 transition-colors duration-300 ${
                          isRtl ? 'font-noto' : 'font-lora italic'
                        }`}
                      >
                        {test.quote}
                      </p>
                    </div>

                    {/* Author Info */}
                    <div className="border-t border-gold-muted/15 pt-4 flex flex-col mt-4 text-start">
                      <span
                        className={`pf-type-caption font-bold text-midnight flex items-center gap-2 ${
                          isRtl ? 'font-cairo' : 'font-dm'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
                        {test.name}
                      </span>
                      <span className={`pf-type-micro text-[#4A4035] tracking-wider uppercase font-medium mt-1 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        {test.role && test.persona ? (
                          isRtl ? `${test.role}، ${test.persona}` : `${test.role} - ${test.persona}`
                        ) : (
                          test.role || test.persona || ''
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        {maxIndex > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-8 relative z-20">
            {/* Slide indicators (44x44 accessible tap targets) */}
            <div className="flex items-center gap-1" role="tablist" aria-label={isRtl ? 'شرائح الشهادات' : 'Testimonial slides'}>
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  onClick={() => setCurrentIndex(idx)}
                  className="w-11 h-11 p-0 flex items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-110"
                  aria-label={isRtl ? `الشريحة ${idx + 1}` : `Go to slide ${idx + 1}`}
                >
                  <span
                    className={`block transition-all duration-300 rounded-full h-2 ${
                      idx === safeIndex ? 'w-6 bg-[#7A5C12]' : 'w-2 bg-[#7A5C12]/35'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                className="bg-ivory border border-gold-muted/40 hover:border-gold hover:bg-gold/10 text-[#7A5C12] transition-all duration-300 rounded-full w-12 h-12 p-0 flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
                aria-label={isRtl ? 'الشريحة السابقة' : 'Previous slide'}
              >
                {isRtl ? <ChevronRight className="w-5 h-5" aria-hidden="true" /> : <ChevronLeft className="w-5 h-5" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="bg-ivory border border-gold-muted/40 hover:border-gold hover:bg-gold/10 text-[#7A5C12] transition-all duration-300 rounded-full w-12 h-12 p-0 flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
                aria-label={isRtl ? 'الشريحة التالية' : 'Next slide'}
              >
                {isRtl ? <ChevronLeft className="w-5 h-5" aria-hidden="true" /> : <ChevronRight className="w-5 h-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
