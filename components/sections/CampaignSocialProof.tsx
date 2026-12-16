import { unstable_cache } from 'next/cache';
import { createStaticClient } from '@/lib/supabase/server';
import { publicTestimonials } from '@/lib/testimonials';
import Testimonials from '@/components/sections/Testimonials';
import { GraduationCap, UserRound, Video, Gift, Users, Clock3 } from 'lucide-react';

const copy = {
  en: ['Al-Azhar faculty', 'Live 1-on-1 classes', 'Online via Zoom', 'Free trial class'],
  ar: ['معلمون من الأزهر', 'حصص فردية مباشرة', 'أونلاين عبر زووم', 'حصة تجريبية مجانية'],
  fr: ['Enseignants d’Al-Azhar', 'Cours individuels en direct', 'En ligne via Zoom', 'Cours d’essai gratuit'],
} as const;

const getSettings = unstable_cache(async () => {
  const { data, error } = await createStaticClient().from('settings').select('key,value')
    .or('key.like.testimonial%,key.like.hero_stat%').abortSignal(AbortSignal.timeout(4000));
  if (error) throw error;
  return Object.fromEntries((data ?? []).map(row => [row.key, row.value])) as Record<string, Record<string, string> | undefined>;
}, ['campaign-social-proof-v1'], { revalidate: 600 });

export default async function CampaignSocialProof({ locale }: { locale: 'en' | 'ar' | 'fr' }) {
  const settings = await getSettings().catch(() => ({} as Record<string, Record<string, string> | undefined>));
  const get = (key: string) => {
    const value = settings[key]?.[locale];
    if (typeof value !== 'string') return undefined;
    return locale === 'ar' ? value.replace(/[\u0640\u064B-\u065F\u0670]/g, '') : value;
  };
  // Only use explicitly configured student, faculty and lesson-hour metrics.
  // No assumed review score or experience count is published.
  const metricIcons = [Users, GraduationCap, Clock3];
  const featureIcons = [GraduationCap, UserRound, Video, Gift];
  const stats = [1, 2, 3].flatMap(id => {
    const value = get('hero_stat' + id + '_value')?.trim();
    const label = get('hero_stat' + id + '_label')?.trim();
    return value && label ? [{ value, label, Icon: metricIcons[id - 1] }] : [];
  });
  const items = stats.length ? stats : copy[locale].map((label, i) => ({ value: '', label, Icon: featureIcons[i] }));
  const reviews = publicTestimonials(get);
  return (
    <>
      <section aria-label={locale === 'ar' ? 'مزايا الأكاديمية' : locale === 'fr' ? 'Les atouts de l’académie' : 'Academy highlights'} className="bg-[#122038] text-[#FDFAF3] border-b border-[#D4A843]/30 py-4">
        <div className="pf-wrap">
          <ul className={`grid grid-cols-2 relative gap-x-4 gap-y-1 text-start ${items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}>
            {items.length > 1 && <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D4A843]/50 to-transparent shadow-[1px_0_3px_rgba(0,0,0,0.55)] md:hidden" />}
            {items.map(({ value, label, Icon }, i) => (
              <li key={label} className={`relative flex min-w-0 items-center gap-1.5 px-1 py-2 md:justify-center md:gap-2 md:px-3 ${items.length % 2 === 1 && i === items.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
                {i > 0 && <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 start-0 hidden w-px bg-gradient-to-b from-transparent via-[#D4A843]/50 to-transparent shadow-[1px_0_3px_rgba(0,0,0,0.55)] md:block" />}
                <Icon size={17} strokeWidth={1.65} className="shrink-0 text-[#D4A843]" aria-hidden="true" />
                <div className="min-w-0">
                  {value && <strong className="block text-lg leading-tight text-[#E9C66C]">{value}</strong>}
                  <span className="block text-[clamp(10px,3.1vw,13px)] leading-snug md:text-sm">{label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {reviews.length > 0 && <Testimonials compact tagOverride={get('testimonials_tag')} titleOverride={get('testimonials_title')} testimonialsList={reviews} />}
    </>
  );
}
