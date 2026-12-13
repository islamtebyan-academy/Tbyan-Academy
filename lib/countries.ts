/* ═══════════════════════════════════════════════════════════════
   Country directory, WhatsApp dial codes, and timezone detection
   ═══════════════════════════════════════════════════════════════ */

export interface CountryOption {
  code: string;
  name: string;
  nameAr: string;
  nameFr: string;
  dial: string;
  flag: string;
}

export const COUNTRIES: CountryOption[] = [
  { code: 'US', name: 'United States', nameAr: 'الولايات المتحدة', nameFr: 'États-Unis', dial: '+1', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', nameAr: 'كندا', nameFr: 'Canada', dial: '+1', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', nameAr: 'المملكة المتحدة', nameFr: 'Royaume-Uni', dial: '+44', flag: '🇬🇧' },
  { code: 'AU', name: 'Australia', nameAr: 'أستراليا', nameFr: 'Australie', dial: '+61', flag: '🇦🇺' },
  { code: 'FR', name: 'France', nameAr: 'فرنسا', nameFr: 'France', dial: '+33', flag: '🇫🇷' },
  { code: 'DE', name: 'Germany', nameAr: 'ألمانيا', nameFr: 'Allemagne', dial: '+49', flag: '🇩🇪' },
  { code: 'BE', name: 'Belgium', nameAr: 'بلجيكا', nameFr: 'Belgique', dial: '+32', flag: '🇧🇪' },
  { code: 'NL', name: 'Netherlands', nameAr: 'هولندا', nameFr: 'Pays-Bas', dial: '+31', flag: '🇳🇱' },
  { code: 'CH', name: 'Switzerland', nameAr: 'سويسرا', nameFr: 'Suisse', dial: '+41', flag: '🇨🇭' },
  { code: 'SE', name: 'Sweden', nameAr: 'السويد', nameFr: 'Suède', dial: '+46', flag: '🇸🇪' },
  { code: 'NO', name: 'Norway', nameAr: 'النرويج', nameFr: 'Norvège', dial: '+47', flag: '🇳🇴' },
  { code: 'DK', name: 'Denmark', nameAr: 'الدنمارك', nameFr: 'Danemark', dial: '+45', flag: '🇩🇰' },
  { code: 'IE', name: 'Ireland', nameAr: 'أيرلندا', nameFr: 'Irlande', dial: '+353', flag: '🇮🇪' },
  { code: 'IT', name: 'Italy', nameAr: 'إيطاليا', nameFr: 'Italie', dial: '+39', flag: '🇮🇹' },
  { code: 'ES', name: 'Spain', nameAr: 'إسبانيا', nameFr: 'Espagne', dial: '+34', flag: '🇪🇸' },
  { code: 'AT', name: 'Austria', nameAr: 'النمسا', nameFr: 'Autriche', dial: '+43', flag: '🇦🇹' },
  { code: 'NZ', name: 'New Zealand', nameAr: 'نيوزيلندا', nameFr: 'Nouvelle-Zélande', dial: '+64', flag: '🇳🇿' },
  { code: 'SG', name: 'Singapore', nameAr: 'سنغافورة', nameFr: 'Singapour', dial: '+65', flag: '🇸🇬' },
  { code: 'MY', name: 'Malaysia', nameAr: 'ماليزيا', nameFr: 'Malaisie', dial: '+60', flag: '🇲🇾' },
  { code: 'ID', name: 'Indonesia', nameAr: 'إندونيسيا', nameFr: 'Indonésie', dial: '+62', flag: '🇮🇩' },
  { code: 'PK', name: 'Pakistan', nameAr: 'باكستان', nameFr: 'Pakistan', dial: '+92', flag: '🇵🇰' },
  { code: 'IN', name: 'India', nameAr: 'الهند', nameFr: 'Inde', dial: '+91', flag: '🇮🇳' },
  { code: 'BD', name: 'Bangladesh', nameAr: 'بنغلاديش', nameFr: 'Bangladesh', dial: '+880', flag: '🇧🇩' },
  { code: 'TR', name: 'Turkey', nameAr: 'تركيا', nameFr: 'Turquie', dial: '+90', flag: '🇹🇷' },
  { code: 'SA', name: 'Saudi Arabia', nameAr: 'السعودية', nameFr: 'Arabie saoudite', dial: '+966', flag: '🇸🇦' },
  { code: 'AE', name: 'UAE', nameAr: 'الإمارات', nameFr: 'Émirats arabes unis', dial: '+971', flag: '🇦🇪' },
  { code: 'QA', name: 'Qatar', nameAr: 'قطر', nameFr: 'Qatar', dial: '+974', flag: '🇶🇦' },
  { code: 'KW', name: 'Kuwait', nameAr: 'الكويت', nameFr: 'Koweït', dial: '+965', flag: '🇰🇼' },
  { code: 'BH', name: 'Bahrain', nameAr: 'البحرين', nameFr: 'Bahreïn', dial: '+973', flag: '🇧🇭' },
  { code: 'OM', name: 'Oman', nameAr: 'عُمان', nameFr: 'Oman', dial: '+968', flag: '🇴🇲' },
  { code: 'EG', name: 'Egypt', nameAr: 'مصر', nameFr: 'Égypte', dial: '+20', flag: '🇪🇬' },
  { code: 'JO', name: 'Jordan', nameAr: 'الأردن', nameFr: 'Jordanie', dial: '+962', flag: '🇯🇴' },
  { code: 'LB', name: 'Lebanon', nameAr: 'لبنان', nameFr: 'Liban', dial: '+961', flag: '🇱🇧' },
  { code: 'PS', name: 'Palestine', nameAr: 'فلسطين', nameFr: 'Palestine', dial: '+970', flag: '🇵🇸' },
  { code: 'MA', name: 'Morocco', nameAr: 'المغرب', nameFr: 'Maroc', dial: '+212', flag: '🇲🇦' },
  { code: 'DZ', name: 'Algeria', nameAr: 'الجزائر', nameFr: 'Algérie', dial: '+213', flag: '🇩🇿' },
  { code: 'TN', name: 'Tunisia', nameAr: 'تونس', nameFr: 'Tunisie', dial: '+216', flag: '🇹🇳' },
  { code: 'LY', name: 'Libya', nameAr: 'ليبيا', nameFr: 'Libye', dial: '+218', flag: '🇱🇾' },
  { code: 'SD', name: 'Sudan', nameAr: 'السودان', nameFr: 'Soudan', dial: '+249', flag: '🇸🇩' },
  { code: 'IQ', name: 'Iraq', nameAr: 'العراق', nameFr: 'Irak', dial: '+964', flag: '🇮🇶' },
  { code: 'SY', name: 'Syria', nameAr: 'سوريا', nameFr: 'Syrie', dial: '+963', flag: '🇸🇾' },
  { code: 'YE', name: 'Yemen', nameAr: 'اليمن', nameFr: 'Yémen', dial: '+967', flag: '🇾🇪' },
  { code: 'ZA', name: 'South Africa', nameAr: 'جنوب أفريقيا', nameFr: 'Afrique du Sud', dial: '+27', flag: '🇿🇦' },
  { code: 'NG', name: 'Nigeria', nameAr: 'نيجيريا', nameFr: 'Nigéria', dial: '+234', flag: '🇳🇬' },
  { code: 'BR', name: 'Brazil', nameAr: 'البرازيل', nameFr: 'Brésil', dial: '+55', flag: '🇧🇷' },
  { code: 'OTHER', name: 'Other Country', nameAr: 'دولة أخرى', nameFr: 'Autre pays', dial: '+', flag: '🌍' },
];

const byCode = (code: string): CountryOption =>
  COUNTRIES.find((c) => c.code === code) || COUNTRIES[COUNTRIES.length - 1];

export const TIMEZONE_COUNTRY_MAP: Record<string, CountryOption> = {
  // United States (all zones including Phoenix, Detroit, Anchorage, Honolulu)
  'America/New_York': byCode('US'),
  'America/Detroit': byCode('US'),
  'America/Kentucky/Louisville': byCode('US'),
  'America/Indiana/Indianapolis': byCode('US'),
  'America/Indiana/Knox': byCode('US'),
  'America/Chicago': byCode('US'),
  'America/Denver': byCode('US'),
  'America/Phoenix': byCode('US'),
  'America/Boise': byCode('US'),
  'America/Los_Angeles': byCode('US'),
  'America/Anchorage': byCode('US'),
  'America/Juneau': byCode('US'),
  'Pacific/Honolulu': byCode('US'),
  // Canada (all major cities including Vancouver, Edmonton, Winnipeg, Halifax)
  'America/Toronto': byCode('CA'),
  'America/Montreal': byCode('CA'),
  'America/Vancouver': byCode('CA'),
  'America/Edmonton': byCode('CA'),
  'America/Winnipeg': byCode('CA'),
  'America/Regina': byCode('CA'),
  'America/Halifax': byCode('CA'),
  'America/St_Johns': byCode('CA'),
  // UK, Ireland, Europe, Oceania, Asia, MENA
  'Europe/London': byCode('GB'),
  'Europe/Dublin': byCode('IE'),
  'Europe/Paris': byCode('FR'),
  'Europe/Berlin': byCode('DE'),
  'Europe/Brussels': byCode('BE'),
  'Europe/Amsterdam': byCode('NL'),
  'Europe/Zurich': byCode('CH'),
  'Europe/Stockholm': byCode('SE'),
  'Europe/Oslo': byCode('NO'),
  'Europe/Copenhagen': byCode('DK'),
  'Europe/Rome': byCode('IT'),
  'Europe/Madrid': byCode('ES'),
  'Europe/Vienna': byCode('AT'),
  'Australia/Sydney': byCode('AU'),
  'Australia/Melbourne': byCode('AU'),
  'Australia/Brisbane': byCode('AU'),
  'Australia/Perth': byCode('AU'),
  'Pacific/Auckland': byCode('NZ'),
  'Asia/Singapore': byCode('SG'),
  'Asia/Kuala_Lumpur': byCode('MY'),
  'Asia/Jakarta': byCode('ID'),
  'Asia/Karachi': byCode('PK'),
  'Asia/Kolkata': byCode('IN'),
  'Asia/Dhaka': byCode('BD'),
  'Europe/Istanbul': byCode('TR'),
  'Asia/Riyadh': byCode('SA'),
  'Asia/Dubai': byCode('AE'),
  'Asia/Qatar': byCode('QA'),
  'Asia/Kuwait': byCode('KW'),
  'Asia/Bahrain': byCode('BH'),
  'Asia/Muscat': byCode('OM'),
  'Africa/Cairo': byCode('EG'),
  'Asia/Amman': byCode('JO'),
  'Asia/Beirut': byCode('LB'),
  'Asia/Gaza': byCode('PS'),
  'Asia/Hebron': byCode('PS'),
  'Africa/Casablanca': byCode('MA'),
  'Africa/Algiers': byCode('DZ'),
  'Africa/Tunis': byCode('TN'),
  'Africa/Tripoli': byCode('LY'),
  'Africa/Khartoum': byCode('SD'),
  'Asia/Baghdad': byCode('IQ'),
  'Asia/Damascus': byCode('SY'),
  'Asia/Aden': byCode('YE'),
  'Africa/Johannesburg': byCode('ZA'),
  'Africa/Lagos': byCode('NG'),
  'America/Sao_Paulo': byCode('BR'),
};

export const COMMON_TIMEZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Phoenix',
  'America/Los_Angeles',
  'America/Toronto',
  'America/Vancouver',
  'America/Edmonton',
  'America/Halifax',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Amsterdam',
  'Europe/Brussels',
  'Europe/Stockholm',
  'Africa/Cairo',
  'Asia/Riyadh',
  'Asia/Dubai',
  'Asia/Qatar',
  'Asia/Kuwait',
  'Asia/Amman',
  'Europe/Istanbul',
  'Asia/Kuala_Lumpur',
  'Australia/Sydney',
  'UTC',
] as const;

export const DEFAULT_COUNTRY: CountryOption = byCode('EG');

export function getCountryLabel(country: CountryOption, locale: string): string {
  if (locale === 'ar') return country.nameAr;
  if (locale === 'fr') return country.nameFr;
  return country.name;
}

export function findCountryByValue(val: string): CountryOption | undefined {
  const norm = val.trim().toLowerCase();
  return COUNTRIES.find(
    (c) =>
      c.code.toLowerCase() === norm ||
      c.name.toLowerCase() === norm ||
      c.nameAr === val.trim() ||
      c.nameFr.toLowerCase() === norm,
  );
}

export function syncWhatsappWithCountryDial(
  currentValue: string,
  previousDial: string,
  nextDial: string,
): string {
  const trimmed = (currentValue || '').trim();
  if (!trimmed || trimmed === previousDial.trim()) {
    return nextDial === '+' ? '+' : `${nextDial} `;
  }
  if (previousDial && previousDial !== '+' && trimmed.startsWith(previousDial)) {
    const rest = trimmed.slice(previousDial.length).trimStart();
    return `${nextDial}${rest ? ` ${rest}` : ' '}`;
  }
  return trimmed;
}

export function detectCountry(): CountryOption {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_COUNTRY_MAP[tz]) {
      return TIMEZONE_COUNTRY_MAP[tz];
    }
    if (tz && tz.startsWith('US/')) return byCode('US');
    if (tz && tz.startsWith('Canada/')) return byCode('CA');

    if (typeof navigator !== 'undefined' && navigator.language) {
      const regionMatch = navigator.language.match(/[-_]([A-Z]{2})$/i);
      if (regionMatch) {
        const match = COUNTRIES.find((c) => c.code === regionMatch[1].toUpperCase());
        if (match) return match;
      }
    }
    return DEFAULT_COUNTRY;
  } catch {
    return DEFAULT_COUNTRY;
  }
}

// Browser time zones are independent of a phone prefix. Keep a matching local
// zone, otherwise suggest a valid one and leave the select editable.
export function zonesFor(country: CountryOption) {
  return Object.keys(TIMEZONE_COUNTRY_MAP).filter(zone => TIMEZONE_COUNTRY_MAP[zone].code === country.code);
}

export function suggestTimezone(country: CountryOption, current: string, detected: string) {
  const choices = zonesFor(country);
  return [current, detected].find(zone => choices.includes(zone)) || choices[0] || current || 'UTC';
}

export function internationalPhone(raw: string, country: CountryOption) {
  const number = raw.trim().replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
    .replace(/[\s().-]/g, '').replace(/^00/, '+');
  if (!number || number === country.dial) return '';
  if (number.startsWith('+')) return number;
  const local = country.code === 'IT' ? number : number.replace(/^0/, '');
  if (country.dial === '+1' && /^1\d{10}$/.test(local)) return '+' + local;
  return country.dial + local;
}

export function validPhone(value: string) {
  return /^\+[1-9]\d{6,14}$/.test(value) && (!value.startsWith('+1') || value.length === 12);
}
