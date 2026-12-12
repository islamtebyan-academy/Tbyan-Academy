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
  const isFr = locale === 'fr';

  const faqs = [
    {
      q: isRtl
        ? 'كيف تجري الحصص الخاصة وما هي الأدوات المطلوبة؟'
        : isFr
          ? 'Comment se déroulent les cours privés et quel matériel faut-il ?'
          : 'How do the private classes work and what tools do I need?',
      a: isRtl
        ? 'تجري جميع الدروس في بث حي مباشر 1-على-1 عبر برنامج Zoom. تحتاج فقط لجهاز كمبيوتر أو جهاز لوحي (تابلت)، واتصال جيد بالإنترنت وسماعة رأس مع ميكروفون لسهولة الاستماع والتلقي.'
        : isFr
          ? 'Tous les cours se déroulent en direct 1-à-1 sur Zoom. Vous avez simplement besoin d’un ordinateur ou d’une tablette, d’une connexion stable et d’un casque avec micro.'
          : 'All sessions are conducted live 1-on-1 on Zoom. You only need a computer or tablet, a stable internet connection, and a headset with a microphone to communicate clearly with your scholar.',
    },
    {
      q: isRtl
        ? 'هل تتوفر معلمات أزهريات للنساء والأطفال؟'
        : isFr
          ? 'Des enseignantes d’Al-Azhar sont-elles disponibles pour les sœurs et enfants ?'
          : 'Can sisters and children learn with a certified female scholar?',
      a: isRtl
        ? 'نعم بالتأكيد. تضم الأكاديمية فريقاً متفرغاً من المعلمات الأزهريات المجازات المتاحات لـجلسة التقييم المجانية والحصص الأسبوعية الدائمة للأخوات والأطفال، مع الحفاظ الكامل على خصوصيتهن بعدم نشر صور أو أسماء خاصة على الموقع.'
        : isFr
          ? 'Oui, absolument. Notre académie dispose d’enseignantes diplômées d’Al-Azhar disponibles dès votre évaluation gratuite et pour vos cours hebdomadaires destinés aux sœurs et aux enfants (leurs profils et photos ne sont pas publiés par respect de leur vie privée).'
          : 'Yes, absolutely. Female Al-Azhar scholars are available on request for both your complimentary 1-on-1 assessment session and ongoing private classes for sisters and children (out of respect for privacy, female teachers’ photos and personal names are not published online).',
    },
    {
      q: isRtl
        ? 'ما هي أوقات الحصص وهل تناسب توقيت أمريكا وكندا وبريطانيا؟'
        : isFr
          ? 'Quels sont les horaires de cours selon les fuseaux américains ou européens ?'
          : 'When do classes run, and do you accommodate US, Canada, UK, and global time zones?',
      a: isRtl
        ? 'نعمل على مدار 24 ساعة طوال أيام الأسبوع وفقاً لظروف كل طالب ومنطقته الزمنية. عند حجز التقييم، يختار الطالب منطقته الزمنية (مثل أمريكا الشمالية أو كندا أو أوروبا أو الخليج) ويتم تحديد المواعيد بما يوافق وقتك المحلي تماماً.'
        : isFr
          ? 'Nos cours fonctionnent 24h/24 et 7j/7 autour de l’emploi du temps de l’élève. Lors de la réservation, vous indiquez votre fuseau horaire (Amérique du Nord, Europe, Golfe, etc.) et nous planifions vos séances exactement à votre heure locale.'
          : 'Classes operate 24/7 by flexible appointment around each student’s daily schedule rather than fixed cohort hours. When booking your free assessment, choose your local timezone (US Eastern/Central/Mountain/Pacific, Canada, UK, Europe, Australia, or MENA) and our coordinator matches you with a scholar available at your exact preferred local time.',
    },
    {
      q: isRtl
        ? 'كيف يتم دفع الرسوم وهل يوجد سداد مسبق؟'
        : isFr
          ? 'Comment s’effectue le règlement après l’essai gratuit ?'
          : 'How are tuition payments handled after the free assessment?',
      a: isRtl
        ? 'لا يوجد بوابة دفع داخل الموقع، ولا يُطلب منك بطاقة بنكية لحجز التقييم. الجلسة الأولى مجانية بالكامل، وبعد اختيار خطتك المناسبة (بدءاً من $16 شهرياً لـ 30 دقيقة أسبوعياً) يتم ترتيب الدفع خارج الموقع مع المنسق بوسيلة الدفع العالمية المناسبة لك.'
        : isFr
          ? 'Il n’y a aucun paiement sur le site et aucune carte n’est demandée pour l’évaluation. Votre première séance est gratuite ; après avoir choisi votre formule (dès 16 $/mois), le règlement est organisé hors site avec votre coordinateur selon le moyen de paiement international adapté à votre pays.'
          : 'There is no checkout on the website and no card required to book. Your 1-on-1 diagnostic session is completely free; if you choose to continue afterward (starting at $16/month for 30-min weekly sessions), your coordinator arranges tuition directly off-site using the global payment method most convenient for your country.',
    },
    {
      q: isRtl
        ? 'ما هي سياسة الإلغاء وجدولة الحصص التعويضية؟'
        : isFr
          ? 'Quelle est votre politique d’annulation et de report ?'
          : 'What is your cancellation and makeup class policy?',
      a: isRtl
        ? 'تتميز الأكاديمية بالمرونة الكاملة. يمكنك إلغاء أي حصة أو إعادة جدولتها مجاناً دون أي رسوم، شريطة إخطار المنسق أو المعلم قبل موعد الحصة بـ 24 ساعة على الأقل.'
        : isFr
          ? 'Nous offrons une flexibilité totale. Vous pouvez annuler ou reporter gratuitement toute séance en prévenant votre coordinateur ou professeur au moins 24 heures à l’avance.'
          : 'We offer full flexibility. You can cancel or reschedule any session with no fees, provided you notify your coordinator or teacher at least 24 hours in advance of the scheduled class time.',
    },
    {
      q: isRtl
        ? 'هل يمكنني إيقاف اشتراكي مؤقتاً أثناء الإجازات؟'
        : isFr
          ? 'Puis-je suspendre mon abonnement pendant les vacances ?'
          : 'Can I pause my subscription during vacations?',
      a: isRtl
        ? 'نعم، يتيح نظامنا إيقاف الاشتراك مؤقتاً لمدة تصل إلى 30 يوماً متواصلة خلال العام الدراسي دون خسارة مواعيدك المفضلة أو المعلم المعين لك.'
        : isFr
          ? 'Oui, vous pouvez suspendre votre abonnement jusqu’à 30 jours par an sans perdre vos créneaux ni votre professeur attitré.'
          : 'Yes, you can pause your monthly membership for up to 30 days during vacations or busy periods. Your slots and assigned teacher will be reserved for you.',
    },
  ];

  return (
    <section className="bg-[#FDFAF3] min-h-screen pt-28 lg:pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/pattern-8star.svg')] bg-[size:100px_100px] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="pf-wrap relative z-10 text-start">
        <div className="max-w-3xl mx-auto">
          <MotionStagger immediate className="text-center mb-12">
            <MotionItem>
              <span className={`inline-block pf-type-micro uppercase tracking-[0.2em] text-[#7A5C12] font-bold mb-2.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {isRtl ? 'الأسئلة الشائعة' : isFr ? 'QUESTIONS FRÉQUENTES' : 'COMMON QUESTIONS'}
              </span>
            </MotionItem>
            <MotionItem>
              <h1 className={`pf-type-h1 text-midnight font-bold mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                {isRtl ? 'الأسئلة الشائعة والإجابات' : isFr ? 'Foire Aux Questions' : 'Frequently Asked Questions'}
              </h1>
            </MotionItem>
          </MotionStagger>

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

          <MotionReveal className="mt-14">
            <div className="bg-[#091521] text-parchment border border-gold-hi/30 rounded-3xl p-8 lg:p-10 text-center shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
              <div className="relative z-10">
                <h3 className={`pf-type-h2 font-bold text-[#D4A843] mb-3 ${isRtl ? 'font-amiri' : 'font-cormorant'}`}>
                  {isRtl ? 'هل لديك أسئلة أخرى لم نجب عليها؟' : isFr ? 'D’autres questions ?' : 'Still have questions?'}
                </h3>
                <p className={`pf-type-caption md:text-[15px] text-parchment/90 leading-relaxed max-w-lg mx-auto mb-7 ${isRtl ? 'font-noto' : 'font-lora'}`}>
                  {isRtl
                    ? 'فريق التنسيق الأكاديمي لدينا جاهز للرد على جميع استفساراتك ومساعدتك في اختيار الخطة المناسبة.'
                    : isFr
                      ? 'Nos coordinateurs académiques répondent à toutes vos questions et préparent votre séance d’essai.'
                      : 'Our academic coordinators are here to assist you. Contact us directly or book your free assessment session.'}
                </p>
                <div className={`flex flex-col sm:flex-row gap-3.5 justify-center ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                  <Link
                    href={localePath(locale, '/contact')}
                    className="pf-control rounded-full uppercase tracking-wider font-bold border border-gold-hi/50 bg-white/[0.06] text-parchment hover:border-gold-hi hover:bg-gold-hi/15 transition-all text-center"
                  >
                    {isRtl ? 'اتصل بنا مباشرة' : isFr ? 'Nous Contacter' : 'Contact Support'}
                  </Link>
                  <Link
                    href={localePath(locale, '/book')}
                    className="btn-gold pf-control rounded-full uppercase tracking-wider font-bold text-center hover:scale-[1.03] transition-transform"
                  >
                    {isRtl ? 'احجز حصة تجريبية مجانية' : isFr ? 'Essai Gratuit' : 'Book Free Trial'}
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
