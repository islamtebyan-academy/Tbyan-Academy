'use server';

import { parsePrice, priceKeys } from '@/lib/pricing';
import { revalidatePath, updateTag } from 'next/cache';
import { getAdminSession } from '@/lib/admin-session';
import { storeImage } from '@/lib/portal-media';
import { translate } from '@/lib/portal';

export async function saveSettings(formData: FormData) {
  const session = await getAdminSession();
  if (!session) return { error: 'Unauthorized.' };
  const locale = String(formData.get('locale') || 'en');
  const t = translate(locale);
  const failed = { error: t('تعذّر حفظ القسم. حدّث الصفحة وحاول مرة أخرى.', 'Cannot save the section. Reload and try again.', 'Enregistrement impossible. Actualisez et réessayez.') };
  const grouped = new Map<string, Record<string, string>>();
  const languages = new Set<string>();
  for (const [field, value] of formData) {
    if (field === 'locale' || field.startsWith('$')) continue;
    const match = /^([a-zA-Z][\w-]{0,119})__(ar|en|fr)$/.exec(field);
    if (!match) continue;
    const [, key, lang] = match;
    if (priceKeys.includes(key)) {
      const amount = parsePrice(value);
      if (!amount) return { error: t('أدخل سعرًا موجبًا بالدولار بمنزلتين عشريتين كحد أقصى.', 'Use a positive USD price with up to two decimal places.', 'Indiquez un prix positif en dollars avec deux décimales maximum.') };
      const price = String(amount);
      grouped.set(key, { ar: price, en: price, fr: price });
      for (const language of ['ar','en','fr']) languages.add(language);
      continue;
    }
    let text: string;
    if (value instanceof File) {
      if (!value.size) continue;
      const result = await storeImage(session.db, value, locale, 'uploads');
      if (!result.url) return { error: result.error || failed.error };
      text = result.url;
    } else {
      if (!value.trim() && !/^testimonial\d+_(name|role|persona|quote)$/.test(key)) continue;
      text = value;
    }
    grouped.set(key, { ...grouped.get(key), [lang]: text });
    languages.add(lang);
  }

  const keys = [...grouped.keys()];
  if (!keys.length) return { error: t('لا توجد قيم للحفظ.', 'No values to save.', 'Aucune valeur à enregistrer.') };
  const { data, error } = await session.db.from('settings').select('key,value').in('key', keys);
  if (error) return failed;
  const previous = new Map(data.map(row => [row.key, row.value]));
  const updated = new Date().toISOString();
  const rows = keys.map(key => ({ key, value: { ...previous.get(key), ...grouped.get(key) }, updated_at: updated }));
  const { error: writeError } = await session.db.from('settings').upsert(rows, { onConflict: 'key' });
  if (writeError) return failed;

  const pricesChanged = keys.some(key => priceKeys.includes(key));
  if (pricesChanged) updateTag('academy-tuition');
  for (const lang of languages) {
    if (pricesChanged) {
      revalidatePath('/' + lang + '/book');
      revalidatePath('/' + lang + '/pricing');
    }
    revalidatePath('/' + lang);
    if (keys.some(key => key.startsWith('footer_'))) revalidatePath('/' + lang, 'layout');
    if (keys.some(key => key.startsWith('about_'))) revalidatePath('/' + lang + '/about');
    if (keys.some(key => key.startsWith('teacher'))) {
      revalidatePath('/' + lang + '/teachers');
      revalidatePath('/' + lang + '/teachers/[slug]', 'page');
    }
    if (keys.some(key => key.startsWith('pricing'))) revalidatePath('/' + lang + '/pricing');
  }
  return { success: true };
}
