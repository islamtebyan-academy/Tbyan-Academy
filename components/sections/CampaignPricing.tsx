'use client';

import { Gift, Wallet, CalendarClock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import Link from '@/components/ui/PublicLink';
import { durations, formatUsd, packages, PACKAGE_TO_FREQUENCY, SESSIONS_PER_MONTH, type DurationMinutes, type PackageId, type Tuition } from '@/lib/pricing';
import { campaignOfferCopy, firstMonthPrice } from '@/lib/campaign-offer';

const benefits = {
  en: ['Free assessment class', 'Pay after the session only if you enroll', 'Reschedule free with 24 hours’ notice', 'First-month guarantee'],
  ar: ['حصة تقييم مجانية', 'ادفع بعد الحصة فقط إذا قررت الاشتراك', 'تغيير الموعد مجانًا بإشعار قبل 24 ساعة', 'ضمان الشهر الأول'],
  fr: ['Évaluation gratuite', 'Payez après la séance si vous vous inscrivez', 'Report gratuit avec 24 h de préavis', 'Garantie du premier mois'],
};
const icons = [Gift, Wallet, CalendarClock, ShieldCheck];

export default function CampaignPricing({ locale, tuition, bookingHref }: { locale: string; tuition: Tuition; bookingHref: string }) {
  const [duration, setDuration] = useState<DurationMinutes>('30');
  const l = campaignOfferCopy(locale);
  const language = locale === 'ar' || locale === 'fr' ? locale : 'en';
  const badge = { en: '50% off first month', ar: 'خصم 50٪ للشهر الأول', fr: '−50 % le premier mois' }[language];
  const unit = { en: 'class', ar: 'حصة', fr: 'cours' }[language];
  const names = locale === 'ar' ? ['الأساسية', 'القياسية', 'المكثفة'] : locale === 'fr' ? ['Débutant', 'Standard', 'Intensive'] : ['Starter', 'Optimal', 'Intensive'];
  function planHref(plan: PackageId) {
    const [path, query = ''] = bookingHref.split('?');
    const params = new URLSearchParams(query);
    params.set('plan', plan);
    params.set('frequency', PACKAGE_TO_FREQUENCY[plan]);
    params.set('duration', duration + 'min');
    params.set('billing', 'monthly');
    return path + '?' + params.toString();
  }
  return (
    <section id="campaign-plans" className="scroll-mt-24 bg-[#FDFAF3] py-7 lg:py-12 border-b border-gold-muted/20">
      <ul className="mx-auto mb-6 grid max-w-[1340px] gap-3 border-b border-gold-muted/25 px-5 pb-5 text-sm font-medium text-midnight sm:grid-cols-2 xl:flex xl:justify-evenly">
        {benefits[language].map((text, i) => {
          const Icon = icons[i];
          return (
            <li key={text} className="flex items-center gap-2">
              <Icon aria-hidden="true" size={18} className="shrink-0 text-[#7A5C12]" />
              {text}
            </li>
          );
        })}
      </ul>
      <div className="pf-wrap">
        <div className="text-center mb-5">
          <h2 className="pf-type-h2 font-bold text-midnight">{l.title}</h2>
          <fieldset className="mt-3">
            <legend className="mx-auto text-sm text-[#4A4035]">{l.duration}</legend>
            <div className="inline-flex mt-2 rounded-full border border-gold-muted/30 bg-white p-1">
              {durations.map(minutes => (
                <button
                  type="button"
                  key={minutes}
                  aria-pressed={duration === minutes}
                  onClick={() => setDuration(minutes)}
                  className={`min-h-11 px-3 sm:px-5 rounded-full text-sm font-bold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C12] ${
                    duration === minutes ? 'bg-[#091521] text-[#E9C66C]' : 'text-midnight hover:bg-[#FDFAF3]'
                  }`}
                >
                  {minutes} {l.unit}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div aria-live="polite" className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {packages.map((plan, i) => {
            const regular = formatUsd(tuition[duration][plan]);
            const frequency = PACKAGE_TO_FREQUENCY[plan];
            const perClass = formatUsd(tuition[duration][plan] / SESSIONS_PER_MONTH[frequency], true);
            const first = firstMonthPrice(tuition, duration, plan, 'monthly');
            const featured = plan === 'optimal';
            return (
              <article key={plan} className={`rounded-2xl border p-4 flex flex-col gap-3 ${featured ? 'bg-[#122038] border-[#D4A843]/55 text-[#FDFAF3]' : 'bg-white border-gold-muted/30 text-midnight'}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold">{names[i]}</h3>
                    <p className="text-sm">{frequency.slice(0, -1)} {locale === 'en' && i === 0 ? 'class / week' : l.weekly}</p>
                    <p className="mt-1 text-sm font-medium"><bdi dir="ltr">{perClass}</bdi> / {unit}</p>
                  </div>
                  <div className="text-end">
                    {first ? (
                      <>
                        <span className="inline-block rounded-full bg-[#F9E9B9] px-2 py-1 text-xs font-bold text-[#513900]">{badge}</span>
                        <p className="text-2xl font-bold tabular-nums"><bdi dir="ltr">{first}</bdi></p>
                        <p className="text-sm">{l.then} <bdi dir="ltr">{regular}</bdi>{l.month}</p>
                      </>
                    ) : (
                      <p className="text-xl font-bold tabular-nums"><bdi dir="ltr">{regular}</bdi><span className="text-sm font-normal">{l.month}</span></p>
                    )}
                  </div>
                </div>
                <Link href={planHref(plan)} prefetch={false} className="mt-auto btn-gold pf-control rounded-full w-full justify-center text-center">{l.trial}</Link>
              </article>
            );
          })}
        </div>
        <p className="text-sm leading-relaxed text-[#4A4035] text-center mt-4">{l.terms} {l.other}</p>
      </div>
    </section>
  );
}
