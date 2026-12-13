'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound, UserPlus } from 'lucide-react';
import { translate } from '@/lib/portal';
import { createAdminAccount, toggleAdminStatus, updatePassword } from '@/app/actions/auth';

export function AccountForm({ locale, mode }: { locale: string; mode: 'password' | 'create' }) {
  const t = translate(locale);
  const create = mode === 'create';
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [role, setRole] = useState('editor');
  const title = create ? t('إضافة مشرف', 'Add administrator', 'Ajouter un compte')
    : t('تغيير كلمة المرور', 'Change password', 'Modifier le mot de passe');
  const failed = create ? t('تعذّر إنشاء الحساب. راجع البريد وصلاحياتك.', 'Check email and permissions.', 'Vérifiez l’adresse et les droits.')
    : t('تعذّر تغيير كلمة المرور. راجع كلمة المرور الحالية وحاول مجددًا.', 'Check the current password and try again.', 'Vérifiez le mot de passe actuel et réessayez.');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSuccess(false);
    setError('');
    if (!create && data.get('newPassword') !== data.get('confirmPassword')) {
      return setError(t('كلمتا المرور غير متطابقتين.', 'Passwords do not match.', 'Mots de passe différents.'));
    }
    if (create && role === 'super_admin' && !window.confirm(t('تأكيد منح صلاحيات إدارة الحسابات والطلاب؟', 'Grant account and student access?', 'Autoriser la gestion des comptes et des élèves ?'))) return;
    setBusy(true);
    try {
      const result = await (create ? createAdminAccount : updatePassword)(null, data);
      if (!result.success) return setError(failed);
      form.reset();
      setRole('editor');
      setSuccess(true);
      if (create) router.refresh();
    } catch { setError(failed); } finally { setBusy(false); }
  }
  return <form className="portal-panel admin-form" onSubmit={submit} onChange={() => { setSuccess(false); setError(''); }} aria-busy={busy}>
    <h2 className="portal-actions">{create ? <UserPlus size={19}/> : <KeyRound size={19}/>}{title}</h2>
    {create ? <>
      <label>{t('الاسم', 'Name', 'Nom')}<input name="name" required autoComplete="off" maxLength={100}/></label>
      <label>{t('البريد الإلكتروني', 'Email', 'E-mail')}<input type="email" dir="ltr" name="email" required autoComplete="off"/></label>
    </> : <label>{t('كلمة المرور الحالية', 'Current password', 'Mot de passe actuel')}
      <input type="password" name="currentPassword" autoComplete="current-password" required/></label>}
    <label>{t('كلمة المرور الجديدة (8 أحرف على الأقل)', 'New password (8+ characters)', 'Nouveau mot de passe (8 caractères minimum)')}
      <input type="password" name={create ? 'password' : 'newPassword'} minLength={8} autoComplete="new-password" required/></label>
    {create ? <>
      <label>{t('الصلاحية', 'Role', 'Rôle')}
        <select name="role" value={role} onChange={event => setRole(event.target.value)}>
          <option value="editor">{t('محرّر', 'Editor', 'Éditeur')}</option>
          <option value="super_admin">{t('مشرف عام', 'Super admin', 'Administrateur')}</option>
        </select>
      </label>
      <p className="portal-sub">{role === 'editor'
        ? t('إدارة محتوى الموقع والصور فقط.', 'Website content and images only.', 'Contenu et images du site uniquement.')
        : t('يشمل إدارة بيانات الطلاب وحسابات المشرفين.', 'Includes student records and administrator accounts.', 'Accès aux dossiers des élèves et aux comptes.')}</p>
    </> : <label>{t('تأكيد كلمة المرور', 'Confirm password', 'Confirmer le mot de passe')}
      <input type="password" name="confirmPassword" minLength={8} autoComplete="new-password" required/></label>}
    {error && <p role="alert" className="portal-error">{error}</p>}
    {success && <p role="status" className="portal-success">{create ? t('تم إنشاء الحساب.', 'Account created.', 'Compte créé.') :
      t('تم تغيير كلمة المرور.', 'Password changed.', 'Mot de passe modifié.')}</p>}
    <button disabled={busy} className="portal-button primary">{busy ? t('جارٍ الحفظ…', 'Saving…', 'Enregistrement…') : title}</button>
  </form>;
}

export function AccountStatus({ locale, id, name, active }: { locale: string; id: string; name: string; active: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const t = translate(locale);
  const action = active ? t('إيقاف الدخول', 'Disable access', 'Suspendre l’accès') : t('تفعيل الدخول', 'Enable access', 'Rétablir l’accès');
  async function toggle() {
    if (!window.confirm(action + ' — ' + name + (locale === 'ar' ? '؟' : '?'))) return;
    setBusy(true);
    setFailed(false);
    try {
      const result = await toggleAdminStatus(id, !active);
      if (!result.success) return setFailed(true);
      router.refresh();
    } catch { setFailed(true); } finally { setBusy(false); }
  }
  return <div>
    <button className={'portal-button' + (active ? ' danger' : '')} onClick={toggle} disabled={busy}
      aria-label={action + ' ' + name}>{busy ? '…' : action}</button>
    {failed && <p className="portal-error" role="alert">{t('تعذّر تعديل الصلاحية.', 'Access change failed.', 'Modification impossible.')}</p>}
  </div>;
}
