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

/**
 * Agreed monthly prices (USD):
 * - 30 min ($4.00/class): $16 (1x/wk), $32 (2x/wk), $48 (3x/wk)
 * - 45 min ($5.50/class): $22 (1x/wk), $44 (2x/wk), $66 (3x/wk)
 * - 60 min ($7.00/class): $28 (1x/wk), $56 (2x/wk), $84 (3x/wk)
 */
export const PRICING_MATRIX: Record<
  DurationMinutes,
  Record<PackageId, { monthly: number; quarterly: number }>
> = {
  '30': {
    starter: { monthly: 16, quarterly: 43.2 },
    optimal: { monthly: 32, quarterly: 86.4 },
    intensive: { monthly: 48, quarterly: 129.6 },
  },
  '45': {
    starter: { monthly: 22, quarterly: 59.4 },
    optimal: { monthly: 44, quarterly: 118.8 },
    intensive: { monthly: 66, quarterly: 178.2 },
  },
  '60': {
    starter: { monthly: 28, quarterly: 75.6 },
    optimal: { monthly: 56, quarterly: 151.2 },
    intensive: { monthly: 84, quarterly: 226.8 },
  },
};

export const PER_CLASS_RATE: Record<DurationMinutes, number> = {
  '30': 4,
  '45': 5.5,
  '60': 7,
};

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

export function getMonthlyTuition(
  duration: DurationMinutes | BookingDurationKey,
  frequency: FrequencyKey,
): number {
  const mins = toDurationMinutes(duration);
  return PER_CLASS_RATE[mins] * SESSIONS_PER_MONTH[frequency];
}

export function getPerClassTuition(duration: DurationMinutes | BookingDurationKey): number {
  return PER_CLASS_RATE[toDurationMinutes(duration)];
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
  overrideMonthlySetting?: string;
  equivalentLabel: string;
  perMonthLabel: string;
  saveLabel: string;
  perClassUnit?: string;
}): PackagePriceDisplay {
  const {
    duration,
    pkgId,
    billingCycle,
    overrideMonthlySetting,
    equivalentLabel,
    perMonthLabel,
    saveLabel,
    perClassUnit,
  } = params;

  const sessionsPerMonth = SESSIONS_PER_MONTH[PACKAGE_TO_FREQUENCY[pkgId]];
  const staticMonthly = PRICING_MATRIX[duration][pkgId].monthly;
  const parsed = overrideMonthlySetting
    ? parseFloat(overrideMonthlySetting.replace(/[^0-9.]/g, ''))
    : NaN;
  const finalMonthly = !isNaN(parsed) && parsed > 0 ? parsed : staticMonthly;
  const finalQuarterly = Math.round(finalMonthly * 3 * 0.9 * 100) / 100;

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
        timeZone: tz,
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
