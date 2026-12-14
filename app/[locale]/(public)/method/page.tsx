import MotionLoop from '@/components/ui/MotionLoop';
import React from 'react';
import Link from '@/components/ui/PublicLink';
import { setRequestLocale } from 'next-intl/server';
import { ShieldAlert, BookOpen, Compass, ArrowLeft, ArrowRight } from 'lucide-react';
import { MotionReveal, MotionStagger, MotionItem } from '@/components/ui/MotionReveal';
import { localePath } from '@/lib/seo';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function MethodPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isRtl = locale === 'ar';

  const pillars = [
    {
      icon: <BookOpen className="text-gold w-6 h-6" />,
      title: isRtl ? 'أصالة السند والتلقي' : 'Isnad-Rooted Transmission',
      desc: isRtl
        ? 'نلتزم بنظام الإسناد والتلقي الفردي الشفهي المباشر كما توارثته الأجيال. لا نعتمد على الفيديوهات المسجلة، بل يتلقى الطالب العلم سماعاً ومشافهة من عالم مجاز ومؤهل.'
        : 'We preserve the authentic system of oral transmission (Isnad). Knowledge is received directly from a qualified, certified scholar through live 1-on-1 dialogue, ensuring proper reception and correction.',
    },
    {
      icon: <ShieldAlert className="text-gold w-6 h-6" />,
      title: isRtl ? 'التدقيق الصارم والمقابلة' : 'Rigorous Faculty Selection',
      desc: isRtl
        ? 'نقبل أقل من 5% من المعلمين المتقدمين. يمر كل مرشح بمقابلة علمية دقيقة واختبارات لأحكام التجويد واللغة، واختبار كفاءة للتواصل بالإنجليزية أو الفرنسية لغير العرب.'
        : 'We enforce strict vetting. Fewer than 5% of applying teachers are accepted. Every candidate undergoes rigorous recitation checks, academic exams, and mock teaching trials in English or French.',
    },
    {
      icon: <Compass className="text-gold w-6 h-6" />,
      title: isRtl ? 'البرنامج الدراسي المخصص' : 'Bespoke Curriculums',
      desc: isRtl
        ? 'كل طالب لديه مساره الخاص. بعد الحصة التجريبية وتقييم المستوى، يبني المعلم بالتعاون مع المنسق خطة دراسية تتناسب مع وقت الطالب وسرعة استيعابه وأهدافه الشخصية.'
        : 'Every student travels on a personalized track. Following the initial trial session, the scholar and coordinator craft a curriculum that matches the student\'s age, background, and speed.',
    },
  ];

  return (
    <section className="bg-[#FDFAF3] min-h-screen pt-28 lg:pt-32 pb-20 relative overflow-hidden">
      {/* Star pattern watermark */}
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10 text-start">
        {/* Header */}
        <MotionStagger immediate className="text-center mb-14">
          <MotionItem>
            <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {isRtl ? 'المنهجية التعليمية' : 'OUR PEDAGOGY'}
            </span>
          </MotionItem>
          <MotionItem>
            <h1 className={`pf-type-h1 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
              {isRtl ? 'كيف نعمل: منهج تبيان الأكاديمي' : 'The Tebyan Method'}
            </h1>
          </MotionItem>
          <MotionItem>
            <p className={`text-[14px] md:text-[15px] text-[#4A4035] max-w-2xl mx-auto leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {isRtl
                ? 'مزاوجة بين الرصانة العلمية العريقة للتعليم التقليدي وأحدث أدوات التواصل التفاعلي الرقمي لتقديم تجربة تعليمية متميزة.'
                : 'Synthesizing traditional Islamic scholarship with modern virtual learning tools to deliver structured, high-contrast education.'}
            </p>
          </MotionItem>
        </MotionStagger>

        {/* Pillars Grid */}
        <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {pillars.map((p, i) => (
            <MotionItem key={i} className="h-full">
              <div className="h-full bg-white border border-gold-muted/20 rounded-2xl p-6 shadow-sm hover:border-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
                <div className="w-11 h-11 bg-[#FDFAF3] rounded-xl flex items-center justify-center border border-gold-muted/25 mb-5 transition-transform duration-300 group-hover:scale-110">
                  {p.icon}
                </div>
                <h2 className={`pf-type-h3 font-bold text-midnight mb-2.5 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {p.title}
                </h2>
                <p className={`pf-type-caption text-[#4A4035] leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>
                  {p.desc}
                </p>
              </div>
            </MotionItem>
          ))}
        </MotionStagger>

        {/* Quality Section */}
        <MotionReveal>
          <div className="bg-[#091521] text-parchment border border-gold-hi/30 rounded-3xl p-8 lg:p-10 text-center shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
            <MotionLoop className="absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full bg-[#D4A843]/12 blur-3xl animate-soft-pulse pointer-events-none" aria-hidden="true" />
            <div className="relative z-10">
              <h3 className={`pf-type-h2 font-bold text-[#D4A843] mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {isRtl ? 'تتبع التقدم وتقارير الأداء' : 'Continuous Quality Assurance'}
              </h3>
              <p className={`pf-type-caption md:text-[15px] text-parchment/90 leading-relaxed max-w-2xl mx-auto mb-7 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                {isRtl
                  ? 'لا نترك شيئاً للصدفة. يكتب المعلم تقريراً مختصراً عقب كل حصة، ونوفر تقارير شهرية شاملة توضح المحتوى المنجز ومستوى التلاوة والحفظ، وملاحظات المعلم للتطوير.'
                  : 'Every session is tracked. Scholars log key progress notes after every class, and our coordinators compile comprehensive monthly reports detailing lessons covered, Tajweed progress, and custom focus points.'}
              </p>
              <Link
                href={localePath(locale, '/book')}
                className={`btn-gold pf-control rounded-full uppercase tracking-wider font-bold inline-flex hover:scale-[1.03] transition-transform ${isRtl ? 'font-cairo' : 'font-dm'}`}
              >
                <span>{isRtl ? 'احجز حصة تجريبية مجانية' : 'Book a Trial Session'}</span>
                {isRtl ? <ArrowLeft size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
              </Link>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
