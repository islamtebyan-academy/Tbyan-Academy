import { redirect } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { requireAdmin } from '@/lib/admin-session';
import { emptyFilters, labels, translate } from '@/lib/portal';
import { listStudents } from '@/app/actions/students';
import StudentDirectory from '@/components/admin/StudentDirectory';

export default async function StudentsPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string; window?: string }>;
}) {
  const { locale } = await params;
  const session = await requireAdmin(locale);
  if (!session.isSuperAdmin) redirect('/' + locale + '/portal');

  const { status, window } = await searchParams;
  const dict = labels(locale);
  const filters = {
    ...emptyFilters,
    status: typeof status === 'string' && Object.hasOwn(dict.status, status) ? status : '',
    window: typeof window === 'string' && Object.hasOwn(dict.window, window) ? window : '',
  };
  const initial = await listStudents(filters);
  const t = translate(locale);
  return (
    <div className="portal-stack">
      <header className="portal-heading">
        <div>
          <p className="portal-kicker">{t('القبول والمتابعة', 'Admissions', 'Admissions')}</p>
          <h1>{t('الطلاب والاشتراكات', 'Students & subscriptions', 'Étudiants et abonnements')}</h1>
        </div>
        <span className="portal-link"><ShieldCheck size={18} />{t('للمشرف العام فقط','Super admin only','Accès administrateur')}</span>
      </header>
      <StudentDirectory locale={locale} key={filters.status + filters.window} initial={initial} filters={filters} />
    </div>
  );
}
