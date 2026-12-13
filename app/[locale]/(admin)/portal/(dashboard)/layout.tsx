import { ExternalLink, LogOut, UserRound } from 'lucide-react';
import { requireAdmin } from '@/lib/admin-session';
import { translate } from '@/lib/portal';
import Logo from '@/components/brand/Logo';
import AdminSidebarNav from '@/components/layout/AdminSidebarNav';
import AdminMobileNav from '@/components/layout/AdminMobileNav';
import './portal.css';
import './admin-tools.css';
import './glass.css';
import './analytics.css';

export const metadata = { robots: { index: false, follow: false } };

export default async function DashboardLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { profile, isSuperAdmin } = await requireAdmin(locale);
  const t = translate(locale);
  const menu = { locale, isSuperAdmin, isRtl: locale === 'ar' };

  return (
    <div className="portal">
      <aside className="portal-sidebar">
        <Logo variant="horizontal" light />
        <div className="portal-account">
          <UserRound size={19} aria-hidden />
          <div className="min-w-0">
            <strong className="block truncate">{profile.name}</strong>
            <span>{isSuperAdmin ? t('مشرف عام','Super admin','Administrateur') : t('محرّر','Editor','Éditeur')}</span>
          </div>
        </div>
        <AdminSidebarNav {...menu} />
        <div className="portal-footer">
          <a href={locale === 'en' ? '/' : '/' + locale} target="_blank" rel="noreferrer">
            <ExternalLink size={18}/>{t('زيارة الموقع','Visit website','Voir le site')}
          </a>
          <form action="/api/auth/signout" method="POST">
            <button type="submit"><LogOut size={18}/>{t('تسجيل الخروج','Sign out','Déconnexion')}</button>
          </form>
        </div>
      </aside>
      <AdminMobileNav {...menu} profileName={profile.name} profileRole={profile.role} />
      <main className="portal-main"><div className="portal-frame">{children}</div></main>
    </div>
  );
}
