import { unstable_cache } from 'next/cache';
import { createStaticClient } from '@/lib/supabase/server';
import { publicTestimonials } from '@/lib/testimonials';
import Testimonials from '@/components/sections/Testimonials';

const copy = {
  en: ['Al-Azhar faculty', 'Live 1-on-1 classes', 'Learn online via Zoom', 'Free trial class'],
  ar: ['معلمون من الأزهر', 'حصص فردية مباشرة', 'التعلم عبر زووم', 'حصة تجريبية مجانية'],
  fr: ['Enseignants d’Al-Azhar', 'Cours individuels en direct', 'Cours en ligne sur Zoom', 'Cours d’essai gratuit'],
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
  const stats = [1, 2, 3].flatMap(id => {
    const value = get('hero_stat' + id + '_value')?.trim();
    const label = get('hero_stat' + id + '_label')?.trim();
    return value && label ? [{ value, label }] : [];
  });
  const items = stats.length ? stats : copy[locale].map(label => ({ value: '', label }));
  const reviews = publicTestimonials(get);
  return (
    <>
      <section aria-label={locale === 'ar' ? 'مزايا الأكاديمية' : locale === 'fr' ? 'Les atouts de l’académie' : 'Academy highlights'} className="bg-[#122038] text-[#FDFAF3] border-b border-[#D4A843]/30 py-4">
        <div className="pf-wrap">
          <ul className={`grid grid-cols-2 gap-3 text-center ${items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}>
            {items.map(({ value, label }) => (
              <li key={label} className="flex flex-col items-center justify-center gap-1 min-w-0">
                {value && <strong className="text-lg leading-tight text-[#E9C66C]">{value}</strong>}
                <span className="text-sm leading-snug">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {reviews.length > 0 && <Testimonials compact tagOverride={get('testimonials_tag')} titleOverride={get('testimonials_title')} testimonialsList={reviews} />}
    </>
  );
}
