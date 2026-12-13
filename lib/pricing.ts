/**
 * Single source of truth for agreed Islam Tebyan Academy tuition rates,
 * package calculations, and 24/7 timezone scheduling display helpers.
 */

export type DurationMinutes = '30' | '45' | '60';
export type BookingDurationKey = '30min' | '45min' | '60min';
export type FrequencyKey = '1x' | '2x' | '3x';
export type PackageId = 'starter' | 'optimal' | 'intensive';

export const PACKAGE_TO_FREQUENCY: Record<PackageId, FrequencyKey> = {
  starter: '1x',
  optimal: '2x',
  intensive: '3x',
};

export const SESSIONS_PER_MONTH: Record<FrequencyKey, number> = {
  '1x': 4,
  '2x': 8,
  '3x': 12,
};

export const packages = ['starter', 'optimal', 'intensive'] as const;
export const durations = ['30', '45', '60'] as const;
export type Tuition = Record<DurationMinutes, Record<PackageId, number>>;
export const defaultTuition: Tuition = {
  '30': { starter: 16, optimal: 32, intensive: 48 },
  '45': { starter: 22, optimal: 44, intensive: 66 },
  '60': { starter: 28, optimal: 56, intensive: 84 },
};

export function priceKey(plan: PackageId, duration: DurationMinutes) {
  return 'pricing_plan' + (packages.indexOf(plan) + 1) + '_price_' + duration;
}

export const priceKeys = packages.flatMap(plan => durations.map(duration => priceKey(plan, duration)));

export function parsePrice(raw: unknown): number | undefined {
  if (typeof raw !== 'string' && typeof raw !== 'number') return;
  const text = String(raw).trim().replace(/^\$\s*/, '').replace(/[٠-٩]/g, n => String(n.charCodeAt(0)-1632)).replace(/[٫,]/, '.');
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(text) || Number(text) <= 0) return;
  return Number(text);
}

// Tuition is in USD for all translations. Legacy records may predate synchronized edits.
export function resolveTuition(settings: Record<string, Record<string, unknown> | undefined>): Tuition {
  const result = {} as Tuition;
  for (const duration of durations) {
    result[duration] = {} as Tuition[DurationMinutes];
    for (const plan of packages) {
      const row = settings[priceKey(plan,duration)];
      result[duration][plan] = parsePrice(row?.en) ?? parsePrice(row?.ar) ?? parsePrice(row?.fr) ?? defaultTuition[duration][plan];
    }
  }
  return result;
}

export function planFor(frequency: FrequencyKey): PackageId {
  return frequency === '1x' ? 'starter' : frequency === '3x' ? 'intensive' : 'optimal';
}

export function toDurationMinutes(duration: DurationMinutes | BookingDurationKey): DurationMinutes {
  if (duration === '30' || duration === '30min') return '30';
  if (duration === '45' || duration === '45min') return '45';
  return '60';
}

export function formatUsd(amount: number, forceDecimals = false): string {
  const rounded = Math.round(amount * 100) / 100;
  if (!forceDecimals && Number.isInteger(rounded)) {
    return `$${rounded}`;
  }
  return `$${rounded.toFixed(2)}`;
}

export interface PackagePriceDisplay {
  amount: string;
  perSession: string;
  savings: string | null;
}

export function calculatePackageDisplay(params: {
  duration: DurationMinutes;
  pkgId: PackageId;
  billingCycle: 'monthly' | 'quarterly';
  tuition: Tuition;
  equivalentLabel: string;
  perMonthLabel: string;
  saveLabel: string;
  perClassUnit?: string;
}): PackagePriceDisplay {
  const {
    duration,
    pkgId,
    billingCycle,
    tuition,
    equivalentLabel,
    perMonthLabel,
    saveLabel,
    perClassUnit,
  } = params;

  const sessionsPerMonth = SESSIONS_PER_MONTH[PACKAGE_TO_FREQUENCY[pkgId]];
  const finalMonthly = tuition[duration][pkgId];
  const finalQuarterly = Math.round(Math.round(finalMonthly * 100) * 27 / 10) / 100;

  if (billingCycle === 'monthly') {
    const rate = finalMonthly / sessionsPerMonth;
    return {
      amount: formatUsd(finalMonthly),
      perSession: perClassUnit ? `${formatUsd(rate, true)}/${perClassUnit}` : formatUsd(rate, true),
      savings: null,
    };
  }

  const rate = finalQuarterly / (sessionsPerMonth * 3);
  const perMonthEquiv = finalQuarterly / 3;
  const savings = finalMonthly * 3 - finalQuarterly;
  return {
    amount: formatUsd(finalQuarterly),
    perSession: perClassUnit ? `${formatUsd(rate, true)}/${perClassUnit}` : formatUsd(rate, true),
    savings: `${equivalentLabel} ${formatUsd(perMonthEquiv)}/${perMonthLabel} (${saveLabel} ${formatUsd(savings)})`,
  };
}

/**
 * Formats the visitor's local time and Cairo reference time for transparent 24/7 scheduling.
 */
export function formatLiveTimezoneComparison(
  timezone: string,
  locale: string,
): { localTime: string; cairoTime: string } {
  const now = new Date();
  const displayLocale = locale === 'ar' ? 'ar-EG' : locale === 'fr' ? 'fr-FR' : 'en-US';

  const formatForZone = (tz: string) => {
    try {
      return new Intl.DateTimeFormat(displayLocale, {
        timeZone: tz, numberingSystem: 'latn',
        hour: 'numeric',
        minute: '2-digit',
      }).format(now);
    } catch {
      return '';
    }
  };

  return {
    localTime: formatForZone(timezone) || formatForZone('UTC'),
    cairoTime: formatForZone('Africa/Cairo'),
  };
}
