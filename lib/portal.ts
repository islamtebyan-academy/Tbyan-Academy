export const pageSize = 20;

export function translate(locale: string) {
  return (ar: string, en: string, fr: string) => locale === 'ar' ? ar : locale === 'fr' ? fr : en;
}

export function labels(locale: string) {
  const t = translate(locale);
  return {
    program: {
      quran: t('القرآن والتجويد', 'Quran & Tajweed', 'Coran et tajwid'),
      arabic: t('اللغة العربية', 'Arabic', 'Langue arabe'),
      islamic: t('العلوم الشرعية', 'Islamic studies', 'Sciences islamiques'),
    },
    status: {
      pending: t('بانتظار التواصل', 'Pending', 'À contacter'),
      scheduled: t('تم تحديد موعد', 'Scheduled', 'Planifié'),
      active: t('نشط', 'Active', 'Actif'),
      inactive: t('غير نشط', 'Inactive', 'Inactif'),
    },
    plan: {
      none: t('بدون باقة', 'No plan', 'Sans forfait'),
      starter: t('الأساسية', 'Starter', 'Initial'),
      standard: t('المثلى', 'Optimal', 'Optimal'),
      intensive: t('المكثفة', 'Intensive', 'Intensif'),
    },
    subscription: {
      pending: t('بانتظار الدفع', 'Awaiting payment', 'Paiement en attente'),
      active: t('ساري', 'Active', 'Actif'),
      paused: t('موقوف مؤقتًا', 'Paused', 'Suspendu'),
      expired: t('منتهي', 'Expired', 'Expiré'),
    },
    window: {
      recent: t('آخر 24 ساعة', 'Last 24 hours', 'Dernières 24 h'),
      expiring: t('تنتهي خلال 3 أيام', 'Expiring in 3 days', 'Échéance sous 3 jours'),
      subscribed: t('اشتراكات نشطة', 'Active subscriptions', 'Abonnements actifs'),
    },
  } satisfies Record<string, Record<string, string>>;
}

export interface Filters {
  query: string;
  program: string;
  status: string;
  plan: string;
  window: string;
  page: number;
}
export const emptyFilters: Filters = { query: '', program: '', status: '', plan: '', window: '', page: 1 };

export function formatDate(date: string | null, locale: string, time = false) {
  if (!date) return '—';
  return new Intl.DateTimeFormat(locale, {
    numberingSystem: 'latn',
    year: 'numeric', month: 'short', day: 'numeric',
    ...(time ? { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' } : { timeZone: 'UTC' }),
  }).format(new Date(date));
}

export function planName(value: string | null | undefined) {
  const plan = value?.split('_')[0] || 'none';
  return plan === 'optimal' ? 'standard' : plan;
}

export function label(map: Record<string, string>, key: string) {
  return Object.hasOwn(map, key) ? map[key] : key || '—';
}

export function shortName(value: string) {
  const parts = value.trim().split(/\s+/);
  return parts.length > 1 ? parts[0] + ' ' + Array.from(parts[parts.length - 1])[0] + '.' : parts[0] || '—';
}

export const preferredTimes = ['flexible','morning','afternoon','evening'] as const;
export type PreferredTime = typeof preferredTimes[number];

export function timeLabels(locale: string): Record<PreferredTime, string> {
  const t = translate(locale);
  return {
    flexible: t('أي وقت مناسب','Flexible','Horaire flexible'),
    morning: t('صباحًا','Morning','Matin'),
    afternoon: t('بعد الظهر','Afternoon','Après-midi'),
    evening: t('مساءً','Evening','Soir'),
  };
}

// Preserve the original quote independently of later subscription edits.
export function schedulingNote(goals?: string | null) {
  const billing = goals?.match(/^\[Billing: (monthly|quarterly)(?: (\$[^\]\r\n]+))?\]\n/) ?? undefined;
  const rest = goals?.slice(billing?.[0].length ?? 0);
  const match = rest?.match(/^\[Preferred time: (morning|afternoon|evening|flexible)\]\n/);
  return { billing, preference: match?.[1] as PreferredTime | undefined, notes: rest?.slice(match?.[0].length ?? 0) };
}
