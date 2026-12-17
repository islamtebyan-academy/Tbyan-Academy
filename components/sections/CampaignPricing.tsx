import Link from '@/components/ui/PublicLink';
import { formatUsd, packages, type Tuition } from '@/lib/pricing';
import { campaignOfferCopy, firstMonthPrice } from '@/lib/campaign-offer';

export default function CampaignPricing({ locale, tuition, bookingHref }: { locale: string; tuition: Tuition; bookingHref: string }) {
  const l = campaignOfferCopy(locale);
  const names = locale === 'ar' ? ['الأساسية', 'القياسية', 'المكثفة'] : locale === 'fr' ? ['Débutant', 'Standard', 'Intensive'] : ['Starter', 'Optimal', 'Intensive'];
  function planHref(plan: string) {
    const [path, query = ''] = bookingHref.split('?');
    const params = new URLSearchParams(query);
    params.set('plan', plan);
    params.set('duration', '30min');
    params.set('billing', 'monthly');
    return path + '?' + params.toString();
  }
  return (
    <section id="campaign-plans" className="scroll-mt-24 bg-[#FDFAF3] py-7 lg:py-12 border-b border-gold-muted/20">
      <div className="pf-wrap">
        <div className="text-center mb-5">
          <h2 className="pf-type-h2 font-bold text-midnight">{l.title}</h2>
          <p className="mt-1 text-sm text-[#4A4035]">{l.duration}</p>
          <p className="mt-2 text-sm font-bold text-[#7A5C12]">{l.headline}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {packages.map((plan, i) => {
            const regular = formatUsd(tuition['30'][plan]);
            const first = firstMonthPrice(tuition, '30', plan, 'monthly');
            const featured = plan === 'optimal';
            return (
              <article key={plan} className={`rounded-2xl border p-4 flex flex-col gap-3 ${featured ? 'bg-[#122038] border-[#D4A843]/55 text-[#FDFAF3]' : 'bg-white border-gold-muted/30 text-midnight'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><h3 className="text-lg font-bold">{names[i]}</h3><p className="text-sm">{i + 1} {locale === 'en' && i === 0 ? 'class / week' : l.weekly}</p></div>
                  <div className="text-end">
                    {first ? <><p className={`text-sm ${featured ? 'text-[#E9C66C]' : 'text-[#7A5C12]'}`}>{l.firstMonth}</p><p className="text-2xl font-bold tabular-nums">{first}</p><p className="text-sm">{l.then} {regular}{l.month}</p></> : <p className="text-xl font-bold tabular-nums">{regular}<span className="text-sm font-normal">{l.month}</span></p>}
                  </div>
                </div>
                <Link href={planHref(plan)} prefetch={false} className="btn-gold pf-control rounded-full w-full justify-center text-center">{l.trial}</Link>
              </article>
            );
          })}
        </div>
        <p className="text-sm leading-relaxed text-[#4A4035] text-center mt-4">{l.terms} {l.other}</p>
      </div>
    </section>
  );
}
