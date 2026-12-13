'use client';

import { useEffect, useState } from 'react';
import { ChartColumn, RefreshCw } from 'lucide-react';
import { formatDate, translate } from '@/lib/portal';
import { Devices, Breakdowns } from './TrafficDetails';
import { isTraffic, periods, signals, type Traffic, type Period, type Signal } from '@/lib/traffic';
import TrafficTrend, { pointLabel } from './TrafficTrend';

const number = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });

function Delta({ current, previous }: { current: number; previous: number }) {
  const change = previous ? (current / previous - 1) * 100 : null;
  return <bdi dir="ltr" className="traffic-change" data-sign={Math.sign(change || 0)}>
    {change === null ? '—' : (change > 0 ? '+' : '') + number(change) + '%'}
  </bdi>;
}

function Quality({ data, locale }: { data: Traffic; locale: string }) {
  const t = translate(locale);
  const format = (n: number) => String(n).padStart(2, '0');
  const seconds = Math.round(data.totals.averageSessionDuration);
  const values = (s: Traffic['totals']) => [s.engagementRate * 100, s.averageSessionDuration,
    s.sessions ? s.screenPageViews / s.sessions : 0, s.keyEvents];
  const labels = [t('نسبة التفاعل','Engagement rate','Taux d’engagement'),t('متوسط مدة الجلسة','Avg. session duration','Durée moyenne'),
    t('المشاهدات لكل جلسة','Views per session','Vues par session'), t('الأحداث الرئيسية','Key events','Événements clés')];
  return <div className="portal-panel traffic-quality">
    {values(data.totals).map((n,i) => <div key={i}>
      <span>{labels[i]}</span>
      <strong dir="ltr">{i === 1 ? format(Math.floor(seconds / 60)) + ':' + format(seconds % 60) : number(n) + (i === 0 ? '%' : '')}</strong>
      <Delta current={n} previous={values(data.before)[i]}/>
    </div>)}
  </div>;
}

export default function InteractiveAnalyticsChart({ locale }: { locale: string }) {
  const t = translate(locale);
  const [period, setPeriod] = useState<Period>('week');
  const [metric, setMetric] = useState<Signal>('activeUsers');
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ key: string; data: Traffic | null }>();
  const key = period + retry;
  useEffect(() => {
    const refresh = () => setRetry(n => n + 1);
    window.addEventListener('portal:refresh', refresh);
    return () => window.removeEventListener('portal:refresh', refresh);
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/analytics?period=' + period, { signal: controller.signal, cache: 'no-store' })
      .then(async response => {
        if (!response.ok) throw Error();
        const data: unknown = await response.json();
        if (!isTraffic(data, period)) throw Error();
        if (!controller.signal.aborted) setResult({ key, data });
      }).catch(() => { if (!controller.signal.aborted) setResult({ key, data: null }); });
    return () => controller.abort();
  }, [period, key]);
  const data = result?.key === key ? result.data : undefined;
  const ranges = [t('اليوم','Today','Aujourd’hui'),t('7 أيام','7 days','7 jours'),t('30 يومًا','30 days','30 jours'),t('6 أشهر','6 months','6 mois')];
  const rangeLabel = data && (period === 'today'
    ? t('اليوم حتى الآن مقارنة بأمس كاملًا','Today so far vs all of yesterday','Aujourd’hui à ce jour et hier en entier')
    : [data.points[0], data.points[data.points.length - 1]].map(point => pointLabel(point.name,locale)).join(' – '));
  const titles = [t('الزوار النشطون','Active users','Visiteurs actifs'),t('الجلسات','Sessions','Sessions'),t('المشاهدات','Views','Vues'),t('الزوار الجدد','New users','Nouveaux visiteurs')];
  return <div className="traffic-suite">
    <div className="traffic-focus">
      <section className="portal-panel traffic-main">
        <div className="portal-section-head">
          <h2><ChartColumn/>{t('تحليل الزيارات','Site traffic','Trafic du site')}</h2>
          <div className="traffic-ranges" role="group" aria-label={t('الفترة','Period','Période')}>
            {periods.map((p,i) => <button key={p} type="button" aria-pressed={p === period} onClick={() => setPeriod(p)}>{ranges[i]}</button>)}
          </div>
        </div>
        {data ? <>
          <div className="traffic-signals">
            {signals.map((name,i) => <button type="button" key={name} aria-pressed={metric === name} onClick={() => setMetric(name)}>
              <span>{titles[i]}</span><strong>{number(data.totals[name])}</strong>
              <Delta current={data.totals[name]} previous={data.before[name]}/>
            </button>)}
          </div>
          <TrafficTrend key={period + metric} points={data.points} locale={locale} metric={metric}/>
          <footer className="portal-note"><span><bdi>GA4</bdi> · {rangeLabel}</span>
            <span>{t('آخر تحديث بتوقيت القاهرة','Updated in Cairo time','Mise à jour, heure du Caire')} · {formatDate(data.updated,locale,true)}</span>
          </footer>
        </> : <div className="portal-empty" role="status">
          {data === null ? <>{t('تعذّر تحميل بيانات الزيارات.','Traffic data is unavailable.','Données indisponibles.')}
            <button className="portal-button" onClick={() => setRetry(n => n + 1)}><RefreshCw size={16}/>{t('إعادة المحاولة','Retry','Réessayer')}</button></>
            : t('جارٍ تحميل الزيارات…','Loading traffic…','Chargement…')}
        </div>}
      </section>
      {data && <Devices data={data} locale={locale}/>}
    </div>
    {data && <>
      <Quality data={data} locale={locale}/>
      <Breakdowns data={data} locale={locale}/>
    </>}
  </div>;
}
