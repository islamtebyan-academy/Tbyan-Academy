import { Globe2, Layers3, Megaphone, Monitor, MonitorSmartphone, Route, Smartphone, Tablet } from 'lucide-react';
import { translate } from '@/lib/portal';
import type { Rank, Traffic } from '@/lib/traffic';

type Props = { data: Traffic; locale: string };
const number = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });
const percent = (rate: number) => number(rate * 100) + '%';

export function Devices({ data, locale }: Props) {
  const t = translate(locale);
  const total = data.totals.sessions;
  const types = {
    mobile: [Smartphone,t('هاتف','Mobile','Mobile')],
    desktop: [Monitor,t('كمبيوتر','Desktop','Ordinateur')],
    tablet: [Tablet,t('جهاز لوحي','Tablet','Tablette')],
  } as const;
  const sum = data.devices.reduce((n,r) => n + r.count,0);
  const devices = data.devices.map(({name,count},i) => {
    const [Icon,title] = Object.hasOwn(types,name) ? types[name as keyof typeof types] : [MonitorSmartphone,name];
    const color = ['#ffb514','#ff7253','#3ed9b3','#b3a5d6','#99b4e3'][i%5];
    return {Icon,title,count,color, part: sum ? count / sum : 0};
  });
  return <section className="portal-panel traffic-devices">
    <div className="portal-section-head"><h2><MonitorSmartphone/>{t('أجهزة الزوار','Devices','Appareils')}</h2></div>
    <div className="device-ring">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="50" stroke="#ffffff16"/>
        {devices.map(({color,part},i) => <circle key={i} cx="60" cy="60" r="50" pathLength="100" stroke={color}
          strokeDasharray={Math.max(0,100*part - (part === 1 ? 0 : Math.min(.8,part*10))) + ' 100'}
          strokeDashoffset={-100*devices.slice(0,i).reduce((n,d) => n + d.part,0)}/>)}
      </svg>
      <div><strong>{number(total)}</strong>{t('جلسة','Sessions','Sessions')}</div>
    </div>
    <ul>{devices.map(({Icon,title,count,color,part},i) => <li key={i}>
      <Icon size={18} color={color}/><span>{title}</span><strong>{number(count)}</strong><bdi dir="ltr" style={{color}}>{percent(part)}</bdi>
    </li>)}</ul>
  </section>;
}

export function Breakdowns({ data, locale }: Props) {
  const t = translate(locale);
  const sessions = t('الجلسات','Sessions','Sessions');
  const views = t('المشاهدات','Views','Vues');
  const rate = t('نسبة التفاعل','Engagement rate','Taux d’engagement');
  const events = t('الأحداث الرئيسية','Key events','Événements clés');
  const unavailable = t('تعذّر تحميل التفاصيل.','Breakdown unavailable.','Détails indisponibles.');
  const empty = t('لا توجد بيانات لهذه الفترة.','No data for this period.','Aucune donnée sur cette période.');
  const groups = [
    {title:t('مصادر الزيارات','Traffic sources','Sources'), rows:data.sources, Icon:Route},
    {title:t('أكثر الصفحات زيارة','Top pages','Pages populaires'), rows:data.pages, Icon:Layers3},
    {title:t('أهم الدول','Top countries','Principaux pays'), rows:data.countries, Icon:Globe2},
  ];
  const display = (row: Rank) => row.name === '(direct) / (none)' ? t('دخول مباشر','Direct','Direct')
    : row.name === '(not set)' ? t('غير محدد','Unknown','Inconnu') : row.name;
  return <>
    <div className="traffic-ranks">
      {groups.map(({title,rows,Icon},i) => {
        const total = i === 1 ? data.totals.screenPageViews : data.totals.sessions;
        return <section key={title} className="portal-panel">
          <div className="portal-section-head"><h2><Icon/>{title}</h2><small>{i === 1 ? views : sessions}</small></div>
          {rows?.length ? <ol>{rows.map((row,index) => {
            const share = total ? row.count / total : 0;
            return <li key={index}>
              <bdi title={display(row)}>{display(row)}</bdi><strong>{number(row.count)}</strong><bdi dir="ltr">{percent(share)}</bdi>
              <div><i style={{width:Math.min(100,share*100)+'%'}}/></div>
            </li>;
          })}</ol> : <p className="portal-empty">{rows ? empty : unavailable}</p>}
        </section>;
      })}
    </div>
    <section className="portal-panel traffic-campaigns">
      <div className="portal-section-head"><h2><Megaphone/>{t('أداء الحملات','Campaign performance','Performances des campagnes')}</h2>
        <span className="portal-sub">Google Analytics 4</span>
      </div>
      {data.campaigns?.length ? <div className="campaign-scroll" tabIndex={0}>
        <table><thead><tr>{[t('الحملة','Campaign','Campagne'),t('المصدر والوسيط','Source / medium','Source / support'),sessions,rate,events]
          .map(title => <th key={title} scope="col">{title}</th>)}</tr></thead>
          <tbody>{data.campaigns.map((row,i) => <tr key={i}>
            <th scope="row"><bdi>{row.name}</bdi></th><td><bdi>{row.source}</bdi></td><td>{number(row.count)}</td>
            <td><bdi dir="ltr">{percent(row.rate)}</bdi></td><td>{number(row.events)}</td>
          </tr>)}</tbody></table>
      </div> : <p className="portal-empty">{data.campaigns === null ? unavailable :
        t('لم تُسجَّل زيارات مرتبطة بحملات في هذه الفترة.','No campaign traffic for this period.','Aucun trafic de campagne sur cette période.')}</p>}
      <p className="portal-note">{t('الأحداث الرئيسية يحددها إعداد Analytics. راجع سجل الطلاب لمعرفة التسجيلات المحفوظة.',
        'Key events are defined in Analytics. See the student directory for saved registrations.',
        'Les événements clés sont définis dans Analytics. Consultez les inscriptions dans le registre des étudiants.')}</p>
    </section>
  </>;
}
