'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { translate } from '@/lib/portal';

export default function DeleteConfirmButton({ name, locale, remove }: {
  name: string; locale: string; remove: () => Promise<{ error?: string; success?: boolean }>;
}) {
  const t = translate(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = t('حذف', 'Delete', 'Supprimer');
  async function submit() {
    setBusy(true);
    setFailed(false);
    try {
      const result = await remove();
      if (!result.success) return setFailed(true);
      dialog.current?.close();
      router.refresh();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button className="portal-button danger" type="button" aria-label={title + ' ' + name} title={title}
        onClick={() => { setFailed(false); dialog.current?.showModal(); }}><Trash2 size={17}/></button>
      <dialog ref={dialog} className="portal-file admin-confirm" aria-label={title} onCancel={e => { if (busy) e.preventDefault(); }}>
        <h3>{t('تأكيد الحذف', 'Confirm deletion', 'Confirmer la suppression')}</h3>
        <bdi>{name}</bdi>
        <p>{t('الحذف نهائي. تأكد أن الموقع لم يعد يستخدم هذا العنصر.', 'Deletion is permanent. Check that the site no longer uses this item.', 'Suppression définitive. Vérifiez que le site n’utilise plus cet élément.')}</p>
        {failed && <p role="alert" className="portal-error">{t('تعذّر تأكيد الحذف. حدّث الصفحة.', 'Deletion not confirmed. Refresh the page.', 'Suppression non confirmée. Actualisez la page.')}</p>}
        <div className="portal-actions">
          <button type="button" className="portal-button" disabled={busy} onClick={() => dialog.current?.close()}>{t('إلغاء', 'Cancel', 'Annuler')}</button>
          <button type="button" className="portal-button danger" disabled={busy} onClick={submit}>{busy ? '…' : title}</button>
        </div>
      </dialog>
    </>
  );
}
