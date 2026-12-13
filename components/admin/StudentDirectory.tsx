'use client';

import { useRef, useState } from 'react';
import { Search, SlidersHorizontal, RotateCcw, RefreshCw } from 'lucide-react';
import { listStudents } from '@/app/actions/students';
import { emptyFilters, pageSize, formatDate, label, labels, translate, type Filters } from '@/lib/portal';
import StudentDetails from './StudentDetails';

type Result = Awaited<ReturnType<typeof listStudents>>;

export default function StudentDirectory({ locale, initial, filters }: {
  locale: string; initial: Result; filters: Filters;
}) {
  const t = translate(locale);
  const dict = labels(locale);
  const [result, setResult] = useState(initial);
  const [draft, setDraft] = useState(filters);
  const [applied, setApplied] = useState(filters);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const list = useRef<HTMLElement>(null);
  const page = applied.page;
  const pages = Math.ceil((result?.count || 0) / pageSize);
  const fields = [
    ['status', t('كل الحالات', 'All statuses', 'Tous les statuts')],
    ['program', t('كل البرامج', 'All programs', 'Tous les programmes')],
    ['plan', t('كل الباقات', 'All plans', 'Tous les forfaits')],
    ['window', t('كل التسجيلات', 'All registrations', 'Toutes les inscriptions')],
  ] as const;

  async function load(next: Filters, message = '') {
    setBusy(true);
    setApplied(next);
    if (next !== applied) setDraft(next);
    setNotice(message);
    try {
      setResult(await listStudents(next));
      if (next.page !== applied.page) list.current?.scrollIntoView({ block: 'start' });
    } catch {
      setResult(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form className="portal-panel portal-filters" onSubmit={event => {
        event.preventDefault();
        void load({ ...draft, page: 1 });
      }}>
        <fieldset disabled={busy}>
          <div className="portal-search">
            <label>
              <Search size={18} />
              <input type="search" autoComplete="off" maxLength={100} dir="auto"
                aria-label={t('بحث', 'Search', 'Rechercher')}
                placeholder={t('الاسم أو البريد أو الهاتف', 'Name, email or phone', 'Nom, e-mail ou téléphone')}
                value={draft.query} onChange={e => setDraft({ ...draft, query: e.target.value })} />
            </label>
            <button type="submit" className="portal-button primary"><SlidersHorizontal size={16}/>{t('تطبيق', 'Apply', 'Appliquer')}</button>
            <button type="button" className="portal-button" onClick={() => void load(emptyFilters)}>
              <RotateCcw size={16}/>{t('مسح', 'Reset', 'Effacer')}
            </button>
          </div>
          <div className="portal-selects">
            {fields.map(([key, title]) => (
              <select key={key} value={draft[key]} aria-label={title} onChange={e => setDraft({ ...draft, [key]: e.target.value })}>
                <option value="">{title}</option>
                {Object.entries(dict[key]).map(([id, text]) => <option key={id} value={id}>{text}</option>)}
              </select>
            ))}
          </div>
        </fieldset>
      </form>
      {notice && <p className="portal-success" role="status">{notice}</p>}
      <section ref={list} className="portal-panel" aria-busy={busy}>
        <div className="portal-section-head">
          <div>
            <h2>{t('سجل الطلاب','Student records','Dossiers étudiants')}</h2>
            <p className="portal-sub">{applied.window === 'expiring' ? t('الأقرب انتهاءً أولًا', 'Soonest expiry first', 'Échéance la plus proche') :
              applied.status === 'pending' ? t('الأقدم أولًا', 'Oldest first', 'Les plus anciens d’abord') : t('الأحدث أولًا', 'Newest first', 'Les plus récents d’abord')} · {t('توقيت القاهرة', 'Cairo time', 'Heure du Caire')}</p>
          </div>
          <div className="portal-actions">
          <span role="status" className="portal-sub">{busy ? t('جارٍ التحميل…','Loading…','Chargement…') :
            result && `${result.count.toLocaleString('en-US')} ${t('نتيجة','results','résultats')}`}</span>
            <button type="button" className="portal-button" disabled={busy} onClick={() => void load(applied)}>
              <RefreshCw size={16}/>{t('تحديث', 'Refresh', 'Actualiser')}
            </button>
          </div>
        </div>
        {!result ? <div className="portal-empty" role="alert">
          {t('تعذّر عرض السجلات. راجع نص البحث أو أعد المحاولة.', 'Records unavailable. Check the search or try again.', 'Vérifiez la recherche ou réessayez.')}
          <button className="portal-button" disabled={busy} onClick={() => void load(applied)}>{t('إعادة المحاولة','Retry','Réessayer')}</button>
        </div> : result.rows.length === 0 ? <p className="portal-empty">{t('لا توجد سجلات مطابقة.','No matching records.','Aucun résultat.')}</p> : (
          <div className="portal-rows">
            {result.rows.map(row => (
              <div className="portal-row student" key={row.id}>
                <div className="portal-person"><bdi>{row.name}</bdi><span>{label(dict.program, row.program)}</span></div>
                <div className="portal-person">
                  {label(dict.plan, row.plan)}
                  <span>{row.plan !== 'none' && label(dict.subscription, row.subscription)}{row.ends && ' · ' + formatDate(row.ends, locale)}</span>
                </div>
                <div className="portal-person"><span>{t('التسجيل','Registered','Inscription')}</span>{formatDate(row.created, locale, true)}</div>
                <span className="portal-state" data-state={row.status}>{label(dict.status, row.status)}</span>
                <StudentDetails id={row.id} locale={locale} disabled={busy}
                  onSaved={message => void load({ ...applied, page: result.rows.length === 1 ? Math.max(1, page - 1) : page }, message)} />
              </div>
            ))}
          </div>
        )}
        {result && (pages > 1 || page > 1) && (
          <div className="portal-pagination">
            <button className="portal-button" disabled={busy || page === 1} onClick={() => void load({ ...applied, page: page - 1 })}>{t('السابق','Previous','Précédent')}</button>
            <span dir="ltr">{page.toLocaleString('en-US')} / {pages.toLocaleString('en-US')}</span>
            <button className="portal-button" disabled={busy || page >= pages} onClick={() => void load({ ...applied, page: page + 1 })}>{t('التالي','Next','Suivant')}</button>
          </div>
        )}
      </section>
    </>
  );
}
