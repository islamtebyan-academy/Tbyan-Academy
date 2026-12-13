export const periods = ['today', 'week', 'month', 'semester'] as const;
export type Period = typeof periods[number];
export const signals = ['activeUsers', 'sessions', 'screenPageViews', 'newUsers'] as const;
export type Signal = typeof signals[number];
const allMetrics = [...signals, 'engagementRate', 'averageSessionDuration', 'keyEvents'] as const;
export type Stats = Record<typeof allMetrics[number], number>;
type Row = { dimensionValues?: { value: string }[]; metricValues: { value: string }[] };
export type Report = { rows?: Row[]; metadata?: { timeZone?: string } };
export type Rank = { name: string; count: number };
export type Point = { name: string; previousName: string; current: Stats; previous: Stats; future: boolean };
export type Traffic = {
  period: Period; totals: Stats; before: Stats; points: Point[]; zone: string; updated: string;
  devices: Rank[]; sources: Rank[]; countries: Rank[] | null; pages: Rank[] | null;
  campaigns: (Rank & { source: string; rate: number; events: number })[] | null;
};

export function localDay(now: Date, timeZone: string) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone, numberingSystem: 'latn' }).format(now);
}

const offset = (date: string, days: number) => new Date(Date.parse(date) + days * 86400000).toISOString().slice(0,10);
function firstOfMonth(date: string, months: number) {
  const d = new Date(date.slice(0,7) + '-01');
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0,10);
}

export function reportPlan(period: Period, day: string) {
  const hourly = period === 'today';
  const monthly = period === 'semester';
  const length = hourly ? 1 : period === 'week' ? 7 : 30;
  // Only complete months are compared in the half-year report.
  const current = monthly
    ? { startDate: firstOfMonth(day, -6), endDate: offset(firstOfMonth(day, 0), -1) }
    : { startDate: length === 1 ? 'today' : (length - 1) + 'daysAgo', endDate: 'today' };
  const previous = monthly
    ? { startDate: firstOfMonth(day, -12), endDate: offset(firstOfMonth(day, -6), -1) }
    : { startDate: (2 * length - 1) + 'daysAgo', endDate: length === 1 ? 'yesterday' : length + 'daysAgo' };
  const compare = [{ ...current, name: 'current' }, { ...previous, name: 'previous' }];
  const field = (name: string) => ({ name });
  const top = (dimension: string, metricName = 'sessions', limit = 6) => ({
    dimensions: [field(dimension)], metrics: [field(metricName)], dateRanges: [current], limit: String(limit),
    orderBys: [{ metric: { metricName }, desc: true }],
  });
  const core = [
    { metrics: allMetrics.map(field), dateRanges: compare },
    { metrics: signals.map(field), dimensions: [field(hourly ? 'hour' : monthly ? 'yearMonth' : 'date')], dateRanges: compare },
    top('deviceCategory', 'sessions', 10), top('sessionSourceMedium'),
  ];
  const detail = [
    top('country'), top('pagePath', 'screenPageViews', 30),
    { ...top('sessionCampaignName', 'sessions', 30), dimensions: ['sessionCampaignName','sessionSourceMedium'].map(field),
      metrics: ['sessions', 'engagementRate', 'keyEvents'].map(field) },
  ];
  return { core, detail, current, previous, length };
}

function value(row: Row | undefined, index: number) {
  const n = Number(row?.metricValues[index]?.value);
  return Number.isFinite(n) ? n : 0;
}
function stats(row?: Row): Stats {
  return Object.fromEntries(allMetrics.map((metric, i) => [metric, value(row, i)])) as Stats;
}
const dimension = (row: Row, i = 0) => row.dimensionValues?.[i]?.value || '';
const rows = (report: Report) => report.rows || [];
// Never return query strings, email addresses or phone numbers in breakdown labels.
function clean(raw: string) {
  const text = raw.split(/[?#]/)[0];
  return /@|%40|\d{9,}/i.test(text) ? '—' : text.slice(0,120);
}
const ranks = (report: Report) => rows(report).map(row => ({ name: clean(dimension(row)), count: value(row,0) }));

export function readTraffic(period: Period, now: Date, core: Report[], detail?: Report[]): Traffic {
  if (core.length !== 4) throw Error('Incomplete report');
  const zone = core[1].metadata?.timeZone || core[0].metadata?.timeZone || 'UTC';
  const day = localDay(now, zone);
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', hourCycle: 'h23' }).format(now));
  const plan = reportPlan(period, localDay(now, 'Africa/Cairo'));
  const monthly = period === 'semester';
  const hourly = period === 'today';
  const totalsFor = (name: string) => stats(rows(core[0]).find(row => dimension(row) === name));
  const totals = totalsFor('current');
  const before = totalsFor('previous');
  const series = new Map(rows(core[1]).map(row => [dimension(row,1) + ':' + dimension(row), stats(row)]));
  const size = hourly ? 24 : monthly ? 6 : plan.length;
  const points = Array.from({ length: size }, (_, i) => {
    const name = hourly ? String(i).padStart(2,'0') : monthly ? firstOfMonth(plan.current.startDate, i).slice(0,7) : offset(day, i + 1 - size);
    const previousName = hourly ? name : monthly ? firstOfMonth(plan.previous.startDate, i).slice(0,7) : offset(name, -size);
    return {
      name, previousName, future: hourly && i > hour,
      current: series.get('current:' + name.replaceAll('-','')) || stats(),
      previous: series.get('previous:' + previousName.replaceAll('-','')) || stats(),
    };
  });
  const extra = detail?.length === 3 ? detail : null;
  return {
    period, totals, before, points, zone, updated: now.toISOString(),
    devices: ranks(core[2]), sources: ranks(core[3]),
    countries: extra && ranks(extra[0]),
    pages: extra && ranks(extra[1]).filter(r => !/\/(portal|admin|api)(\/|$)/i.test(r.name)).slice(0,6),
    campaigns: extra && rows(extra[2]).filter(row => !/^\((direct|not set|referral|organic|none|other)\)$/i.test(dimension(row)))
      .slice(0,8).map(row => ({
        name: clean(dimension(row)), source: clean(dimension(row,1)), count: value(row,0),
        rate: value(row,1), events: value(row,2),
      })),
  };
}

// The browser can still receive a cached response from an earlier deployment.
export function isTraffic(data: unknown, period: Period): data is Traffic {
  if (!data || typeof data !== 'object') return false;
  const report = data as Traffic;
  const validStats = (s: Stats) => allMetrics.every(metric => Number.isFinite(s?.[metric]));
  const validRank = (r: Rank) => typeof r?.name === 'string' && Number.isFinite(r.count);
  const validRanks = (r: Rank[]) => Array.isArray(r) && r.every(validRank);
  const validDate = (s: string) => typeof s === 'string' && (period === 'today'
    ? /^(0\d|1\d|2[0-3])$/.test(s)
    : s.length === (period === 'semester' ? 7 : 10) && Number.isFinite(Date.parse(s)));
  return report.period === period && typeof report.zone === 'string' && Number.isFinite(Date.parse(report.updated)) &&
    validStats(report.totals) && validStats(report.before) && Array.isArray(report.points) &&
    report.points.length === ({ today: 24, week: 7, month: 30, semester: 6 })[period] &&
    report.points.every(p => validDate(p?.name) && validDate(p.previousName) && validStats(p.current) && validStats(p.previous)) &&
    validRanks(report.devices) && validRanks(report.sources) &&
    (report.countries === null || validRanks(report.countries)) && (report.pages === null || validRanks(report.pages)) &&
    (report.campaigns === null || (validRanks(report.campaigns) && report.campaigns.every(c =>
      typeof c.source === 'string' && Number.isFinite(c.events) && Number.isFinite(c.rate))));
}
