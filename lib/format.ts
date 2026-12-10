const ARABIC_INDIC_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
};

/**
 * Normalize Arabic-Indic and Persian digits to Latin numerals (0-9) for consistent UI rendering.
 */
export function normalizeDigits(value: string | number): string {
  return String(value).replace(/[٠-٩۰-۹]/g, (ch) => ARABIC_INDIC_MAP[ch] ?? ch);
}

/**
 * Format numbers with consistent Latin digits across all locales (ar, en, fr).
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Strip tatweel and Arabic diacritics from general UI copy (not intended for Quranic verses).
 */
export function cleanUiArabic(text: string): string {
  return normalizeDigits(text).replace(/[\u0640\u064b-\u0652\u0670]/g, '');
}
