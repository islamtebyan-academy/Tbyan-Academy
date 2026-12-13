'use client';

import { useId, useState } from 'react';
import { translate } from '@/lib/portal';
import type { Point, Signal } from '@/lib/traffic';

export function pointLabel(key: string, locale: string) {
  if (key.length === 2) return key + ':00';
  const month = key.length === 7;
  return new Intl.DateTimeFormat(locale, {
    numberingSystem: 'latn', timeZone: 'UTC', month:'short',
    ...(month ? { year: '2-digit' as const } : { day: 'numeric' as const }),
  }).format(new Date(month ? key + '-01' : key));
}

function niceStep(max: number) {
  const scale = 10 ** Math.floor(Math.log10(Math.max(1, max / 4)));
  return ( [1, 2, 2.5, 5, 10].find(value => Number.isInteger(value * scale) && value * scale * 4 >= max) || 10 ) * scale;
}

// Horizontal handles at turning points keep the curve within its sample bounds.
function pathFor(samples: number[], step: number, ceiling: number) {
  return samples.map((n, index) => {
    const y = 200 - 200 * n / ceiling;
    if (!index) return 'M0,' + y;
    const x = step * index;
    const previousY = 200 - 200 * samples[index - 1] / ceiling;
    return 'C' + (x - step * .55) + ',' + previousY + ' ' + (x - step * .45) + ',' + y + ' ' + x + ',' + y;
  }).join(' ');
}

export default function TrafficTrend({ points, metric, locale }: { points: Point[]; metric: Signal; locale: string }) {
  const t = translate(locale);
  const [selected, select] = useState<number | null>(null);
  const [compare, setCompare] = useState(true);
  const fill = useId().replaceAll(':','');
  const live = points.filter(p => !p.future).map(p => p.current[metric]);
  const past = points.map(p => p.previous[metric]);
  const max = Math.max(0, ...live, ...(compare ? past : []));
  const step = niceStep(max);
  const ceiling = step * 4;
  const dx = 720 / (points.length - 1);
  const d = pathFor(live, dx, ceiling);
  const y = (n: number) => (100 * (1 - n / ceiling)) + '%';
  const x = (i: number) => 100 * i / (points.length - 1) + '%';
  const currentTitle = t('الفترة الحالية','Current period','Période actuelle');
  const pastTitle = t('الفترة السابقة','Previous period','Période précédente');
  const selectedPoint = selected === null ? undefined : points[selected];
  const ticks = points.length <= 7 ? points.length : 6;
  return <div className="traffic-trend">
    <div className="trend-legend">
      <span>{currentTitle}</span>
      <button aria-pressed={compare} type="button" onClick={() => setCompare(!compare)}>{pastTitle}</button>
    </div>
    {max === 0 ? <p className="portal-empty">{t('لم يُسجّل نشاط لهذا المؤشر.', 'No activity for this metric.', 'Aucune activité pour cet indicateur.')}</p> :
      <div dir="ltr" className="trend-chart" onMouseLeave={() => select(null)} onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) select(null);
      }}>
        {[0,1,2,3,4].map(i => <div key={i} className="trend-rule" style={{top: i * 25 + '%'}}>
          <span>{((4-i)*step).toLocaleString('en-US', { notation: 'compact', maximumFractionDigits: 1 })}</span>
        </div>)}
        <svg className="trend-art" viewBox="0 0 720 200" preserveAspectRatio="none" aria-hidden>
          <defs><linearGradient id={fill} x1="0%" x2="0%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#1c5695" stopOpacity=".35"/>
            <stop offset="100%" stopColor="#1c5695" stopOpacity=".015"/>
          </linearGradient></defs>
          <path fill={'url(#' + fill + ')'} d={d + 'L' + (live.length-1)*dx + ',200 L0,200 Z'}/>
          {compare && <path d={pathFor(past,dx,ceiling)} fill="none" stroke="#e18800" strokeWidth="2.2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke"/>}
          <path d={d} fill="none" stroke="#163e74" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
        </svg>
        {points.map((point,i) => <button className="trend-target" key={point.name} type="button"
          style={{left: x(i), width: (100 / (points.length-1)) + '%'}}
          onPointerEnter={() => select(i)} onClick={() => select(i)} onFocus={() => select(i)}
          aria-label={[pointLabel(point.name,locale), point.future ? '—' : point.current[metric], ...(compare ? [pastTitle, past[i]] : [])].join(' · ')}
          aria-pressed={selected === i}>
          {!point.future && (points.length <= 7 || i === live.length-1 || selected === i) &&
            <i style={{top:y(live[i])}}/>}
          {compare && selected === i && <i className="trend-past" style={{top:y(past[i])}}/>}
        </button>)}
        {selectedPoint && selected !== null && <div role="status" className="trend-tip" dir={locale === 'ar' ? 'rtl' : 'ltr'}
          style={{left:'clamp(5.4rem, ' + x(selected) + ', 100% - 5.4rem)'}}>
          <span><bdi>{pointLabel(selectedPoint.name, locale)}</bdi><strong>{selectedPoint.future ? '—' : live[selected].toLocaleString('en-US')}</strong></span>
          {compare && <span><bdi>{selectedPoint.name.length === 2 ? t('أمس','Yesterday','Hier') : pointLabel(selectedPoint.previousName, locale)}</bdi>
            <strong>{past[selected].toLocaleString('en-US')}</strong></span>}
        </div>}
        <div className="trend-ticks">{Array.from({length:ticks},(_,i) => {
          const index = Math.round(i*(points.length-1)/(ticks-1));
          return <bdi key={index} style={{left:x(index)}}>{pointLabel(points[index].name, locale)}</bdi>;
        })}</div>
      </div>}
  </div>;
}
