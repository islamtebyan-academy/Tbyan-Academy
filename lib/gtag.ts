export const GOOGLE_ADS_ID = 'AW-18440732535';
export const WHATSAPP_CONVERSION_SEND_TO = 'AW-18440732535/PqGrCKXtsoEdEPf-nNlE';
export const ASSESSMENT_FORM_CONVERSION_SEND_TO = 'AW-18440732535/E9WKCNPw9cgdEPf-nNlE';

const PENDING_ASSESSMENT_KEY = 'tebyan_pending_assessment_conversion';
const MAX_PENDING_AGE_MS = 15 * 60 * 1000;
const WHATSAPP_CLICK_DEBOUNCE_MS = 1000;

interface PendingAssessmentConversion {
  id: string;
  source?: string;
  track?: string;
  ts: number;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    gtag_report_conversion?: (url?: string) => void;
    __tebyanLastWaConv?: number;
  }
}

const firedAssessmentIds = new Set<string>();

function createEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getThankYouPath(locale: string): string {
  return locale === 'en' ? '/thank-you' : `/${locale}/thank-you`;
}

/**
 * Fires the Google Ads WhatsApp Contact conversion once per click
 * using the single shared gtag_report_conversion(url) function across every wa.me button.
 * All WhatsApp buttons open in a new tab (target="_blank"), so no window.location redirect is performed.
 */
export function gtag_report_conversion(url?: string): void {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag_report_conversion === 'function') {
    window.gtag_report_conversion(url);
    return;
  }

  const now = Date.now();
  if (now - (window.__tebyanLastWaConv || 0) < WHATSAPP_CLICK_DEBOUNCE_MS) return;
  window.__tebyanLastWaConv = now;

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: WHATSAPP_CONVERSION_SEND_TO,
      transport_type: 'beacon',
    });
  }
}

export function trackWhatsAppContact(url?: string): void {
  gtag_report_conversion(url);
}

/**
 * Records a genuine form submission right after POST /api/booking succeeds
 * so the Thank You page fires the conversion strictly once (never on raw button click or refresh).
 */
export function markAssessmentFormSubmitted(meta?: {
  source?: string;
  track?: string;
}): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: PendingAssessmentConversion = {
      id: createEventId(),
      source: meta?.source,
      track: meta?.track,
      ts: Date.now(),
    };
    window.sessionStorage.setItem(PENDING_ASSESSMENT_KEY, JSON.stringify(payload));
  } catch {
    // Ignore sessionStorage restrictions in private/sandboxed browsing
  }
}

/**
 * Runs on the Thank You page mount. Fires both `free_trial_lead` and the
 * Google Ads Assessment Form Submit conversion strictly once per real submission.
 */
export function fireAssessmentFormConversionOnThankYou(): boolean {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return false;

  let raw: string | null = null;
  try {
    raw = window.sessionStorage.getItem(PENDING_ASSESSMENT_KEY);
    if (raw) {
      window.sessionStorage.removeItem(PENDING_ASSESSMENT_KEY);
    }
  } catch {
    return false;
  }

  if (!raw) return false;

  let pending: PendingAssessmentConversion;
  try {
    pending = JSON.parse(raw) as PendingAssessmentConversion;
  } catch {
    return false;
  }

  if (!pending?.id || typeof pending.ts !== 'number') return false;
  if (Date.now() - pending.ts > MAX_PENDING_AGE_MS) return false;
  if (firedAssessmentIds.has(pending.id)) return false;

  firedAssessmentIds.add(pending.id);

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'free_trial_lead', {
      ...(pending.source ? { lead_source: pending.source } : {}),
      ...(pending.track ? { course_track: pending.track } : {}),
    });

    window.gtag('event', 'conversion', {
      send_to: ASSESSMENT_FORM_CONVERSION_SEND_TO,
      value: 1.0,
      currency: 'EGP',
      transaction_id: pending.id,
    });
    return true;
  }

  return false;
}
