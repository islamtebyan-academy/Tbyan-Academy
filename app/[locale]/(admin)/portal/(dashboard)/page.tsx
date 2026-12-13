import Link from 'next/link';
import { getNow } from 'next-intl/server';
import { ArrowUpRight, BookOpen, CalendarDays, CalendarClock, Clock3, CheckCircle2, GraduationCap, UsersRound, UserPlus, ShieldCheck, ScrollText } from 'lucide-react';
import { requireAdmin } from '@/lib/admin-session';
import { formatDate, labels, label, shortName, translate } from '@/lib/portal';
import InteractiveAnalyticsChart from '@/components/admin/InteractiveAnalyticsChart';
import RefreshOverview from '@/components/admin/RefreshOverview';
import StudentDetails from '@/components/admin/StudentDetails';

export default async function DashboardHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { db, isSuperAdmin } = await requireAdmin(locale);
  const t = translate(locale);
  const dict = labels(locale);
  const base = '/' + locale + '/portal';
  const students = base + '/students';
  const now = (await getNow()).getTime();
  const count = { count: 'exact', head: true } as const;
  const studentCount = () => db.from('students').select('id', count);
  const [courses, latest, summary] = await Promise.all([
    db.from('courses').select('id', count).eq('status', 'published'),
    db.from('settings').select('key,updated_at').order('updated_at', { ascending: false }).limit(1).maybeSingle(),
    isSuperAdmin ? Promise.all([
      db.from('students').select('created_at', { count: 'exact' }).eq('status', 'pending')
        .order('created_at').limit(1),
      studentCount().gte('created_at', new Date(now - 86400000).toISOString()),
      studentCount().eq('subscription_status', 'active').neq('subscription_plan', 'none')
        .gt('subscription_ends_at', new Date(now).toISOString())
        .lte('subscription_ends_at', new Date(now + 3 * 86400000).toISOString()),
      studentCount(),
      studentCount().eq('subscription_status', 'active'),
      db.from('students').select('id,full_name,status,program,created_at')
        .order('created_at', { ascending: false }).order('id', { ascending: false }).limit(5),
      studentCount().eq('status', 'scheduled'),
      studentCount().eq('status', 'active'),
      studentCount().gte('created_at', new Date(now - 172800000).toISOString())
        .lt('created_at', new Date(now - 86400000).toISOString()),
    ]) : null,
  ]);
  const number = (value: number | null) => value === null ? '—' : value.toLocaleString('en-US');
  const diff = summary && summary[1].count !== null && summary[8].count !== null
    ? summary[1].count - summary[8].count : null;
  const metrics = summary ? [
    { name: t('إجمالي التسجيلات','All registrations','Inscriptions'), amount: summary[3].count, path: '', Icon: UsersRound,
      note: t('عرض سجل الطلاب','Open student directory','Voir les étudiants') },
    { name: t('طلبات آخر 24 ساعة','Last 24 hours','Dernières 24 h'), amount: summary[1].count, path: '?window=recent', Icon: UserPlus,
      note: <><bdi dir="ltr">{diff && diff > 0 ? '+' : ''}{number(diff)}</bdi> {t('عن الـ 24 ساعة السابقة','vs previous 24 h','sur les 24 h précédentes')}</> },
    { name: t('بانتظار التواصل','Pending follow-up','À contacter'), amount: summary[0].count, path: '?status=pending', Icon: Clock3,
      note: t('متابعة الأقدم أولًا','Follow up oldest first','Traiter les plus anciennes') },
    { name: t('الاشتراكات النشطة','Active plans','Abonnements actifs'), amount: summary[4].count, path: '?window=subscribed', Icon: GraduationCap,
      note: t('عرض الاشتراكات','View subscriptions','Voir les abonnements') },
  ] : [];
  const recent = summary?.[5];
  const waitingSince = summary?.[0].data?.[0]?.created_at;
  return (
    <div className="portal-stack">
      <header className="portal-heading">
        <div>
          <p className="portal-kicker">{t('إدارة الأكاديمية','Academy administration','Administration de l’académie')}</p>
          <h1>{t('لوحة الأداء والمتابعة','Academy overview','Tableau de bord')}</h1>
        </div>
        <div className="portal-actions">
          <span className="portal-date"><CalendarDays size={17}/>{formatDate(new Date(now).toISOString(), locale, true)} · {t('القاهرة','Cairo','Le Caire')}</span>
          <RefreshOverview locale={locale} />
        </div>
      </header>
      {summary && (
        <>
          <div className="portal-metrics">
            {metrics.map(({ name, amount, path, Icon, note }) => (
              <Link key={path} prefetch={false} href={students + path}>
                <span><i><Icon size={20} aria-hidden/></i>{name}</span>
                <strong dir="ltr">{number(amount)}</strong>
                <small>{note}</small>
                <ArrowUpRight size={18} aria-hidden className="portal-arrow" />
              </Link>
            ))}
          </div>
          <InteractiveAnalyticsChart locale={locale}/>
          <div className="admission-grid">
          <aside className="portal-panel admission-panel">
            <div className="portal-section-head"><h2><CheckCircle2 size={20}/>{t('متابعة القبول','Admissions','Suivi des demandes')}</h2></div>
            <div className="admission-counts">
              {(['pending','scheduled','active'] as const).map((status,index) => {
                const n = summary[[0,6,7][index]].count;
                const total = summary[3].count;
                return <Link key={status} href={students + '?status=' + status} prefetch={false}>
                  <span>{dict.status[status]}</span><strong>{number(n)}</strong>
                  <meter min={0} max={total || 1} value={Math.min(n || 0,total || 1)} aria-label={dict.status[status]}/>
                </Link>;
              })}
            </div>
            <Link className="admission-due" href={students + '?window=expiring'} prefetch={false}>
              <CalendarClock size={18}/>{t('تنتهي خلال 3 أيام','Due in 3 days','Échéance sous 3 jours')}<strong>{number(summary[2].count)}</strong>
            </Link>
          {waitingSince && (
            <Link className="portal-follow" href={students + '?status=pending'} prefetch={false}>
              <Clock3 size={20}/>
              <span>{t('أقدم طلب بانتظار التواصل', 'Oldest pending request', 'Demande en attente la plus ancienne')} <bdi>{formatDate(waitingSince, locale, true)}</bdi></span>
              <strong>{t('ابدأ بالأقدم', 'Oldest first', 'Voir les demandes')} <ArrowUpRight size={17}/></strong>
            </Link>
          )}
          </aside>
          {summary.some(item => item.error) && <p className="portal-error" role="alert">{t('تعذّر تحميل بعض بيانات التسجيل. أعد تحميل الصفحة.','Some registration data is unavailable. Reload to try again.','Données partielles. Rechargez la page.')}</p>}
          <section className="portal-panel recent-requests">
            <div className="portal-section-head">
              <h2>{t('أحدث طلبات التقييم','Recent assessment requests','Dernières demandes')}</h2>
              <Link className="portal-link" href={students} prefetch={false}>{t('كل التسجيلات','All registrations','Toutes les inscriptions')} <ArrowUpRight size={17}/></Link>
            </div>
            {recent?.data?.length ? (
              <div className="portal-rows">
                {recent.data.map(row => (
                  <div key={row.id} className="portal-row">
                    <div className="portal-person"><bdi>{shortName(row.full_name)}</bdi><span>{label(dict.program, row.program)}</span></div>
                    <span className="portal-sub">{formatDate(row.created_at, locale, true)}</span>
                    <span className="portal-state" data-state={row.status}>{label(dict.status, row.status)}</span>
                    <StudentDetails id={row.id} locale={locale} />
                  </div>
                ))}
              </div>
            ) : !recent?.error && <p className="portal-empty">{t('لم تصل طلبات بعد.','No requests yet.','Aucune demande reçue.')}</p>}
            <div className="portal-note"><ShieldCheck size={17}/>{t('بيانات التواصل متاحة داخل ملف الطالب فقط.','Contact details appear only in the student file.','Les coordonnées figurent uniquement dans le dossier.')}</div>
          </section>
          </div>
        </>
      )}
      <div className="portal-tools">
        {summary && <Link prefetch={false} href={students + '?window=expiring'}><CalendarClock/>{t('تجديد خلال 3 أيام','Renewal in 3 days','Échéance sous 3 jours')}<strong>{number(summary[2].count)}</strong></Link>}
        <Link prefetch={false} href={base + '/courses'}><BookOpen />{t('مقررات منشورة','Published courses','Cours publiés')}<strong>{number(courses.count)}</strong></Link>
        <Link prefetch={false} href={base + '/content'}><ScrollText />{t('آخر تعديل للمحتوى','Last content edit','Contenu modifié le')}<strong>{formatDate(latest.data?.updated_at, locale)}</strong></Link>
      </div>
    </div>
  );
}
