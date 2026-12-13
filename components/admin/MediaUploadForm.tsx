'use client';

import { type FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Copy, Upload } from 'lucide-react';
import { uploadMedia } from '@/app/actions/media';
import { translate } from '@/lib/portal';

export function CopyLink({ locale, url }: { locale: string; url: string }) {
  const t = translate(locale);
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready');
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState('copied');
    } catch { setState('manual'); }
  }
  const label = t('نسخ الرابط', 'Copy link', 'Copier le lien');
  return <>
    <button className="portal-button" type="button" onClick={copy} aria-live="polite"><Copy size={16}/>
      {state === 'copied' ? t('تم النسخ', 'Copied', 'Copié') : label}</button>
    {state === 'manual' && <input readOnly dir="ltr" aria-label={label} value={url} onFocus={e => e.target.select()}/>}
  </>;
}

export default function MediaUploadForm({ locale }: { locale: string }) {
  const t = translate(locale);
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [uploaded, setUploaded] = useState<{ url: string; bytes: number }>();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get('mediaFile');
    if (!(file instanceof File) || file.size > 4 * 1024 * 1024) {
      return setError(t('اختر صورة حتى 4 ميجابايت.', 'Choose an image up to 4 MB.', 'Choisissez une image de 4 Mo maximum.'));
    }
    setBusy(true);
    setError('');
    setUploaded(undefined);
    try {
      const result = await uploadMedia(null, data);
      if (result.error || !result.url) return setError(result.error || 'Upload failed');
      setUploaded({ url: result.url, bytes: result.bytes });
      form.reset();
      router.refresh();
    } catch {
      setError(t('تعذّر رفع الصورة.', 'Upload failed.', 'Échec du téléversement.'));
    } finally { setBusy(false); }
  }
  return <form className="portal-panel admin-form admin-upload" onSubmit={submit} aria-busy={busy}>
    <input type="hidden" name="locale" value={locale}/>
    <label>{t('صورة جديدة حتى 4 ميجابايت', 'New image up to 4 MB', 'Nouvelle image de 4 Mo maximum')} · JPG / PNG / WebP / AVIF
      <input type="file" name="mediaFile" required disabled={busy} accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={() => { setError(''); setUploaded(undefined); }}/>
    </label>
    <button className="portal-button primary" disabled={busy}><Upload size={17}/>
      {busy ? t('جارٍ الضغط والرفع…', 'Optimizing and uploading…', 'Optimisation et envoi…') : t('رفع الصورة', 'Upload image', 'Envoyer')}</button>
    <p className="portal-sub">{t('الصور متاحة للعامة. تجنّب صور الطلاب وبياناتهم الشخصية. تُحفظ الصورة بصيغة WebP حتى 100 كيلوبايت.',
      'Images are public. Keep student photos and personal details private. Images are saved as WebP up to 100 KB.',
      'Images publiques. Gardez les photos et données des élèves privées. Format WebP de 100 Ko maximum.')}</p>
    {error && <p className="portal-error" role="alert">{error}</p>}
    {uploaded && <div className="portal-actions portal-success" role="status">
      {t('تم الرفع', 'Uploaded', 'Image envoyée')} · <bdi>{Math.ceil(uploaded.bytes / 1024)} KB</bdi>
      <CopyLink locale={locale} url={uploaded.url}/>
    </div>}
  </form>;
}
