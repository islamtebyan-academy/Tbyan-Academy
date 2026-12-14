import { unstable_cache } from 'next/cache';
import { createStaticClient } from '@/lib/supabase/server';
import { priceKeys, resolveTuition, defaultTuition } from '@/lib/pricing';

const teacherFields = ['name','title','education','specialty','languages','image','bio'];
export const teacherKeys = (index: number, full = false) => [
  ...teacherFields,
  ...(full ? ['ijazas','qualifications','experiences','skills'] : []),
  ...(full && index === 2 ? ['scholarlyTextTitle','scholarlyTexts'] : []),
  ...(full && index === 3 ? ['specialSectionTitle','specialSectionText'] : []),
].map(field => 'teacher' + index + '_' + field);

async function readKeys(keys: string[]) {
  const { data, error } = await createStaticClient().from('settings').select('key,value')
    .in('key', keys).abortSignal(AbortSignal.timeout(4000));
  if (error || !data) throw Error('Public content unavailable');
  return Object.fromEntries(data.filter(row => keys.includes(row.key)).map(row => [row.key, row.value]));
}

// Select only the strings actually rendered, including when the data source returns extra rows.
export async function pageText(keys: string[], locale: string, fallbackEnglish = false) {
  const result: Record<string,Record<string,string>> = {};
  try {
    const settings = await readKeys(keys);
    for (const key of keys) {
      const value = settings[key]?.[locale] || (fallbackEnglish && settings[key]?.en);
      if (typeof value === 'string') result[key] = { [locale]: value };
    }
  } catch {
    console.warn('Using default page copy');
  }
  return result;
}

const cachedTuition = unstable_cache(async () => resolveTuition(await readKeys(priceKeys)),
  ['academy-usd-tuition-v1'], { tags: ['academy-tuition'], revalidate: 600 });

// Long-lived public HTML and its pricing data share the same invalidation tag.
const cachedPublicTuition = unstable_cache(async () => resolveTuition(await readKeys(priceKeys)),
  ['academy-usd-public-tuition-v1'], { tags: ['academy-tuition'], revalidate: 86400 });

export async function getPublicTuition() {
  try {
    return await cachedPublicTuition();
  } catch {
    console.warn('Using default academy tuition');
    return defaultTuition;
  }
}

export async function getTuition() {
  try {
    return await cachedTuition();
  } catch {
    // Keep public pages and free assessments available during transient CMS failures.
    console.warn('Using default academy tuition');
    return defaultTuition;
  }
}
