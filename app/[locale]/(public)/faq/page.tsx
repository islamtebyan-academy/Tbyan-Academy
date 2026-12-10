import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { MotionReveal, MotionStagger, MotionItem } from '@/components/ui/MotionReveal';
import { localePath } from '@/lib/seo';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function FAQPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isRtl = locale === 'ar';

  const faqs = [
    {
      q: isRtl ? 'كيف تجري الحصص الخاصة وما هي الأدوات المطلوبة؟' : 'How do the private classes work and what tools do I need?',
      a: isRtl
        ? 'تجري جميع الدروس في بث حي مباشر 1-على-1 عبر برنامج Zoom. تحتاج فقط لجهاز كمبيوتر أو جهاز لوحي (تابلت)، واتصال جيد بالإنترنت وسماعة رأس مع ميكروفون لسهولة الاستماع والتلقي.'
        : 'All sessions are conducted live 1-on-1 on Zoom. You only need a computer or tablet, a stable internet connection, and a headset with a microphone to communicate clearly with your scholar.',
    },
    {
      q: isRtl ? 'هل يمكنني اختيار جنس المعلم المفضل؟' : 'Can I select my preferred teacher gender?',
      a: isRtl
        ? 'نعم، بكل تأكيد. يمكنك تحديد تفضيلك لمعلم (رجل) أو معلمة (امرأة) أثناء تعبئة استمارة حجز الحصة التجريبية، وسيقوم المنسق بتعيين المعلم المناسب لتفضيلك تماماً.'
        : 'Yes, absolutely. You can specify whether you prefer a male or female scholar when filling out the free trial booking form, and our coordinators will match you accordingly.',
    },
    {
      q: isRtl ? 'ما هي سياسة الإلغاء وجدولة الحصص التعويضية؟' : 'What is your cancellation and makeup class policy?',
      a: isRtl
        ? 'تتميز الأكاديمية بالمرونة الكاملة. يمكنك إلغاء أي حصة أو إعادة جدولتها مجاناً دون أي رسوم، شريطة إخطار المنسق أو المعلم قبل موعد الحصة بـ 24 ساعة على الأقل.'
        : 'We offer full flexibility. You can cancel or reschedule any session with no fees, provided you notify your coordinator or teacher at least 24 hours in advance of the scheduled class time.',
    },
    {
      q: isRtl ? 'هل يمكنني إيقاف اشتراكي مؤقتاً أثناء الإجازات؟' : 'Can I pause my subscription during vacations?',
      a: isRtl
        ? 'نعم، يتيح نظامنا إيقاف الاشتراك مؤقتاً لمدة تصل إلى 30 يوماً متواصلة خلال العام الدراسي دون خسارة مواعيدك المفضلة أو المعلم المعين لك.'
        : 'Yes, you can pause your monthly membership for up to 30 days during vacations or busy periods. Your slots and assigned teacher will be reserved for you.',
    },
  ];

  return (
    <section className="bg-[#FDFAF3] min-h-screen pt-28 lg:pt-32 pb-20 relative overflow-hidden">
      {/* Star pattern watermark */}
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10 text-start">
        <div className="max-w-3xl mx-auto">
          {/* Title */}
          <MotionStagger immediate className="text-center mb-12">
            <MotionItem>
              <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {isRtl ? 'الأسئلة الشائعة' : 'COMMON QUESTIONS'}
              </span>
            </MotionItem>
            <MotionItem>
              <h1 className={`pf-type-h1 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {isRtl ? 'الأسئلة الشائعة والإجابات' : 'Frequently Asked Questions'}
              </h1>
            </MotionItem>
          </MotionStagger>

          {/* Q&A List */}
          <MotionStagger className="space-y-4">
            {faqs.map((faq, i) => (
              <MotionItem key={i}>
                <div className="bg-white border border-gold-muted/20 rounded-2xl p-5 lg:p-6 shadow-sm hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300">
                  <h2 className={`pf-type-h3 font-bold text-midnight mb-2 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                    {faq.q}
                  </h2>
                  <p className={`pf-type-caption text-[#4A4035] leading-relaxed ${isRtl ? 'font-noto' : 'font-lora'}`}>
                    {faq.a}
                  </p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>

          {/* Contact CTA */}
          <MotionReveal className="mt-14">
            <div className="bg-[#091521] text-parchment border border-gold-hi/30 rounded-3xl p-8 lg:p-10 text-center shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
              <div className="relative z-10">
                <h3 className={`pf-type-h2 font-bold text-[#D4A843] mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {isRtl ? 'هل لديك أسئلة أخرى لم نجب عليها؟' : 'Still have questions?'}
                </h3>
                <p className={`pf-type-caption md:text-[15px] text-parchment/90 leading-relaxed max-w-lg mx-auto mb-7 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                  {isRtl
                    ? 'فريق التنسيق الأكاديمي لدينا جاهز للرد على جميع استفساراتك ومساعدتك في اختيار الخطة المناسبة.'
                    : 'Our academic coordinators are here to assist you. Contact us directly or book your free assessment session.'}
                </p>
                <div className={`flex flex-col sm:flex-row gap-3.5 justify-center ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  <Link
                    href={localePath(locale, '/contact')}
                    className="pf-control rounded-full uppercase tracking-wider font-bold border border-gold-hi/50 bg-white/[0.06] text-parchment hover:border-gold-hi hover:bg-gold-hi/15 transition-all text-center"
                  >
                    {isRtl ? 'اتصل بنا مباشرة' : 'Contact Support'}
                  </Link>
                  <Link
                    href={localePath(locale, '/book')}
                    className="btn-gold pf-control rounded-full uppercase tracking-wider font-bold text-center hover:scale-[1.03] transition-transform"
                  >
                    {isRtl ? 'احجز حصة تجريبية مجانية' : 'Book Free Trial'}
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
