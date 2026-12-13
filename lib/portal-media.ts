import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { optimizeImage } from './optimized-image';
import { translate } from './portal';

export const folders = ['uploads', 'courses', 'articles'] as const;
type Folder = typeof folders[number];

export async function storeImage(db: SupabaseClient, file: File, locale: string, folder: Folder) {
  const t = translate(locale);
  let webp: Buffer;
  try {
    webp = await optimizeImage(file);
  } catch {
    return { error: t('تعذّر تجهيز الصورة. جرّب صورة ثابتة أصغر من 4 ميجابايت بصيغة JPG أو PNG أو WebP أو AVIF.',
      'Use a smaller static JPG, PNG, WebP or AVIF under 4 MB.',
      'Choisissez une image fixe JPG, PNG, WebP ou AVIF de moins de 4 Mo.') };
  }
  const base = file.name.replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 42);
  const path = folder + '/' + (base || 'image') + '-' + crypto.randomUUID() + '.webp';
  const bucket = db.storage.from('media');
  const { error } = await bucket.upload(path, webp, { contentType: 'image/webp', cacheControl: '31536000', upsert: false });
  if (error) return { error: t('تعذّر رفع الصورة. حاول مجددًا.', 'Upload failed. Try again.', 'Échec du téléversement. Réessayez.') };
  return { success: true, url: bucket.getPublicUrl(path).data.publicUrl, bytes: webp.length };
}

export async function listMedia(db: SupabaseClient, folder?: Folder) {
  const bucket = db.storage.from('media');
  const results = await Promise.all((folder ? [folder] : folders).map(async prefix => {
    const { data, error } = await bucket.list(prefix, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });
    return {
      error,
      files: (data || []).filter(file => file.id && !file.name.startsWith('.')).map(file => {
        const path = prefix + '/' + file.name;
        return { name: file.name, path, folder: prefix, created: file.created_at || '', bytes: Number(file.metadata?.size),
          url: bucket.getPublicUrl(path).data.publicUrl };
      }),
    };
  }));
  return {
    failed: results.some(result => result.error),
    files: results.flatMap(result => result.files).sort((a, b) => b.created.localeCompare(a.created)),
  };
}
