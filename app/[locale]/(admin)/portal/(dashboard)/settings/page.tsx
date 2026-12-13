import { requireAdmin } from '@/lib/admin-session';
import { formatDate, translate } from '@/lib/portal';
import { AccountForm, AccountStatus } from '@/components/admin/AccountForms';

export default async function SettingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { db, profile, isSuperAdmin } = await requireAdmin(locale);
  const t = translate(locale);
  const { data, error } = isSuperAdmin
    ? await db.from('admin_profiles').select('id,name,email,role,active,last_login').order('name')
    : { data: [], error: null };
  return <div className="portal-stack">
    <header className="portal-heading">
      <div>
        <p className="portal-kicker">{t('الحساب والأمان', 'Account security', 'Sécurité du compte')}</p>
        <h1>{isSuperAdmin ? t('إدارة المشرفين', 'Administrators', 'Administrateurs') : t('حسابي', 'My account', 'Mon compte')}</h1>
      </div>
      <strong><bdi>{profile.name}</bdi></strong>
    </header>
    <div className="admin-forms">
      <AccountForm locale={locale} mode="password"/>
      {isSuperAdmin && <AccountForm locale={locale} mode="create"/>}
    </div>
    {isSuperAdmin && <section className="portal-panel">
      <div className="portal-section-head">
        <h2>{t('صلاحيات الدخول', 'Account access', 'Accès aux comptes')}</h2>
        <p className="portal-sub">{t('آخر دخول بتوقيت القاهرة', 'Last login in Cairo time', 'Dernière connexion, heure du Caire')}</p>
      </div>
      {error && <p className="portal-error" role="alert">{t('تعذّر عرض الحسابات. أعد تحميل الصفحة.', 'Unable to load accounts. Reload.', 'Chargement impossible. Actualisez.')}</p>}
      {data?.map(item => <article className="admin-profile" key={item.id}>
        <div><strong><bdi>{item.name}</bdi></strong><bdi className="portal-sub">{item.email}</bdi></div>
        <div>
          <div className="portal-actions">
            {item.role === 'super_admin' ? t('مشرف عام', 'Super admin', 'Administrateur') : t('محرّر', 'Editor', 'Éditeur')}
            <span className="portal-state" data-state={item.active ? 'active' : 'inactive'}>
              {item.active ? t('نشط', 'Active', 'Actif') : t('موقوف', 'Disabled', 'Suspendu')}
            </span>
          </div>
          <span className="portal-sub">{formatDate(item.last_login, locale, true)}</span>
        </div>
        {item.id === profile.id ? <span className="portal-sub">{t('حسابك الحالي', 'Your account', 'Votre compte')}</span> :
          <AccountStatus locale={locale} name={item.name} id={item.id} active={item.active}/>}
      </article>)}
    </section>}
  </div>;
}
