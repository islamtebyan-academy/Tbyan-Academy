'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, MessageCircle, X, Trash2, ChevronRight, TriangleAlert, Save } from 'lucide-react';
import { deleteStudent, getStudent, updateStudentSubscription } from '@/app/actions/students';
import { labels, label, translate, planName, timeLabels, schedulingNote } from '@/lib/portal';

export default function StudentDetails({ id, locale, onSaved, disabled }: {
  id: string; locale: string; onSaved?: (message: string) => void; disabled?: boolean;
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const deleteButton = useRef<HTMLButtonElement>(null);
  const warning = useRef<HTMLElement>(null);
  const warningId = useId();
  const request = useRef(0);
  const [record, setRecord] = useState<Awaited<ReturnType<typeof getStudent>>>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const t = translate(locale);
  const dict = labels(locale);
  const unavailable = t('تعذّر فتح الملف. أغلق النافذة وأعد المحاولة.', 'Could not load. Close and try again.', 'Fermez et réessayez.');
  const failed = t('لم يُحفظ التغيير. ربما حدّث مشرف آخر الملف. افتحه مرة أخرى.', 'Change not saved. Another admin may have edited this record. Reopen it.', 'Modification non enregistrée. Rouvrez le dossier.');
  const close = t('إغلاق', 'Close', 'Fermer');
  const title = t('ملف الطالب', 'Student file', 'Dossier étudiant');

  useEffect(() => {
    if (!confirm) return;
    warning.current?.querySelector('button')?.focus({ preventScroll: true });
    warning.current?.scrollIntoView({ block: 'nearest' });
  }, [confirm]);

  function cancelDelete() {
    setConfirm(false);
    setError('');
    requestAnimationFrame(() => deleteButton.current?.focus());
  }

  async function open() {
    const current = ++request.current;
    setError('');
    setConfirm(false);
    dialog.current?.showModal();
    const data = await getStudent(id).catch(() => null);
    if (current !== request.current) return;
    if (data) setRecord(data);
    else setError(unavailable);
  }

  async function save(form?: FormData) {
    if (!record || busy) return;
    const values = form && Object.fromEntries(form);
    if (values?.startsAt && values.endsAt && values.startsAt > values.endsAt) {
      setError(t('يجب أن يكون تاريخ الانتهاء بعد البدء أو في نفس اليوم.', 'End date must be on or after the start date.', 'Vérifiez les dates du forfait.'));
      return;
    }
    const version = { id, updated_at: record.updated_at };
    setBusy(true);
    setError('');
    const ok = await (values ? updateStudentSubscription({ ...version, ...values }) : deleteStudent(version)).catch(() => false);
    setBusy(false);
    if (!ok) return setError(form ? failed : t('تعذّر حذف السجل. أعد فتح الملف وحاول مرة أخرى.', 'Could not delete the record. Reopen the file and try again.', 'Suppression impossible. Rouvrez le dossier et réessayez.'));
    dialog.current?.close();
    if (onSaved) onSaved(form ? t('تم حفظ التعديلات.', 'Changes saved.', 'Modifications enregistrées.') : t('تم حذف السجل.', 'Record removed.', 'Dossier supprimé.'));
    else router.refresh();
  }
  const options = (map: Record<string, string>) => Object.entries(map).map(([k,v]) => <option key={k} value={k}>{v}</option>);
  const { preference, notes, billing: requestedBilling } = schedulingNote(record?.goals);
  const plan = record?.subscription_plan as string | undefined;
  const billing = requestedBilling ?? plan?.match(/_(monthly|quarterly)(?: \((.*)\))?$/);
  const whatsapp = record?.phone?.replace(/\D/g, '');
  return (
    <>
      <button className="portal-button portal-open" type="button" disabled={disabled} onClick={open} aria-haspopup="dialog">
        {t('فتح الملف','Open file','Ouvrir')}<ChevronRight size={15} className="rtl:rotate-180" />
      </button>
      <dialog ref={dialog} className="portal-file" aria-label={title} onCancel={e => {
        if (busy || confirm) e.preventDefault();
        if (confirm && !busy) cancelDelete();
      }}
        onClose={() => { request.current++; setRecord(null); setConfirm(false); setError(''); }}>
        <div className="portal-section-head">
          <h2>{title}</h2>
          <button type="button" className="portal-button" aria-label={close} disabled={busy} onClick={() => dialog.current?.close()}><X size={18}/></button>
        </div>
        {record ? <div className="portal-file-content">
          <div className="portal-contact">
            <h3><bdi>{record.full_name}</bdi></h3>
            <p>{label(dict.program, record.program)} · <bdi>{record.frequency}</bdi> {t('أسبوعيًا', 'per week', 'par semaine')} · <bdi>{record.duration?.replace('min', '')}</bdi> {t('دقيقة', 'min', 'min')}</p>
            <p><bdi>{record.country}</bdi> · <bdi>{record.timezone}</bdi></p>
            <a className="portal-link" href={'mailto:' + encodeURIComponent(record.email)}><Mail size={17}/><bdi>{record.email}</bdi></a>
            {whatsapp && <a className="portal-link" target="_blank" rel="noreferrer" href={'https://wa.me/' + whatsapp}><MessageCircle size={17}/><span dir="ltr">{record.phone}</span></a>}
            <h4>{t('تفاصيل الطلب','Application','Demande')}</h4>
            <p>{t('الفئة العمرية','Age group','Tranche d’âge')} · {label({
              child: t('طفل','Child','Enfant'), teen: t('يافع','Teen','Adolescent'), adult: t('بالغ','Adult','Adulte'),
            },record.age_group)}</p>
            <p>{t('المعلّم المفضل','Teacher preference','Préférence')} · {label({
              any: t('بدون تفضيل','Any','Indifférent'), male: t('معلّم','Male','Enseignant'), female: t('معلّمة','Female','Enseignante'),
            },record.gender_preference)}</p>
            {preference && <p>{t('الموعد المفضل بتوقيت الطالب','Preferred time in student’s zone','Horaire préféré de l’élève')} · <strong>{timeLabels(locale)[preference]}</strong></p>}
            <p dir="auto" className="whitespace-pre-wrap">{notes}</p>
            {billing && <p>{billing[1] === 'quarterly' ? t('ربع سنوي', 'Quarterly', 'Trimestriel') : t('شهري', 'Monthly', 'Mensuel')} {billing[2] && <bdi>{billing[2]}</bdi>}</p>}
          </div>
          <form onSubmit={e => { e.preventDefault(); void save(new FormData(e.currentTarget)); }}>
            <fieldset className="portal-edit" disabled={busy || confirm}>
              <label>{t('حالة المتابعة','Follow-up','Suivi')}<select name="status" defaultValue={record.status}>{options(dict.status)}</select></label>
              <label>{t('الباقة','Plan','Forfait')}
                <select name="subscriptionPlan" defaultValue="keep">
                  <option value="keep">{t('الحالية','Current','Actuel')} · {label(dict.plan, planName(plan))}</option>
                  {options(dict.plan)}
                </select>
              </label>
              <label>{t('حالة الاشتراك','Subscription','Abonnement')}<select name="subscriptionStatus" defaultValue={record.subscription_status || 'pending'}>{options(dict.subscription)}</select></label>
              <div className="portal-dates">
                <label>{t('البدء','Start','Début')}<input type="date" lang="en-GB" dir="ltr" name="startsAt" defaultValue={record.subscription_starts_at?.slice(0,10) || ''}/></label>
                <label>{t('الانتهاء','End','Fin')}<input type="date" lang="en-GB" dir="ltr" name="endsAt" defaultValue={record.subscription_ends_at?.slice(0,10) || ''}/></label>
              </div>
              <div className="portal-file-actions">
                <button className="portal-button primary" type="submit">
                  <Save size={17} aria-hidden="true"/>
                  {busy && !confirm ? t('جارٍ الحفظ…','Saving…','Enregistrement…') : t('حفظ التعديلات','Save changes','Enregistrer')}
                </button>
                <button ref={deleteButton} className="portal-button danger" type="button"
                  aria-expanded={confirm} aria-controls={confirm ? warningId : undefined}
                  onClick={() => { setError(''); setConfirm(true); }}>
                  <Trash2 size={17} aria-hidden="true"/>{t('حذف السجل','Delete record','Supprimer')}
                </button>
              </div>
            </fieldset>
          </form>
          {confirm && <section ref={warning} id={warningId} className="portal-delete"
            role="group" aria-labelledby={warningId + '-title'} aria-describedby={warningId + '-note'}>
            <div className="portal-delete-message">
              <TriangleAlert size={22} aria-hidden="true"/>
              <div>
                <h3 id={warningId + '-title'}>{t('هل تريد حذف سجل الطالب؟', 'Delete this student record?', 'Supprimer ce dossier étudiant ?')}</h3>
                <p id={warningId + '-note'}>{t('سيُحذف السجل نهائيًا، ولن تتمكن من استعادته.', 'This will permanently delete the record. You can’t undo this action.', 'Le dossier sera supprimé définitivement. Cette action est irréversible.')}</p>
              </div>
            </div>
            <div className="portal-delete-actions">
              <button type="button" className="portal-button" disabled={busy} onClick={cancelDelete}>{t('إلغاء','Cancel','Annuler')}</button>
              <button type="button" className="portal-button portal-delete-confirm" disabled={busy} onClick={() => void save()}>
                <Trash2 size={16} aria-hidden="true"/>
                {busy ? t('جارٍ الحذف…','Deleting…','Suppression…') : t('تأكيد الحذف','Confirm deletion','Confirmer')}
              </button>
            </div>
          </section>}
          {error && <p className="portal-error" role="alert">{error}</p>}
        </div> : <p className="portal-empty" role="status">{error || t('جارٍ فتح الملف…','Loading…','Chargement…')}</p>}
      </dialog>
    </>
  );
}
