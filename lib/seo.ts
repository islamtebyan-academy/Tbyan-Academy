import type { Metadata } from 'next';

export const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || 'https://islamtebyan.com';
export const DEFAULT_OG_IMAGE = '/og/default-og.png';
export const SUPPORT_EMAIL = 'islamtebyan@gmail.com';
export const SUPPORT_PHONE = '+201019281416';

export const SOCIAL_PROFILES = [
  'https://www.facebook.com/profile.php?id=61590678633766',
  'https://www.youtube.com/@TebianIslam',
  'https://www.instagram.com/islamtebyan/',
  'https://www.tiktok.com/@isalm_tebyan/',
] as const;

export const BRAND_NAME: Record<'ar' | 'en' | 'fr', string> = {
  ar: 'أكاديمية إسلام تبيان',
  en: 'Islam Tebyan Academy',
  fr: 'Académie Islam Tebyan',
};

export function normalizeLocale(locale: string): 'ar' | 'en' | 'fr' {
  return locale === 'ar' || locale === 'fr' ? locale : 'en';
}

export function cleanText(value?: string | null): string {
  return (value ?? '').replace(/[\s\u00a0\u200b]+/g, ' ').trim();
}

/**
 * Returns the canonical served pathname honoring next-intl defaultLocale='en' & localePrefix='as-needed'.
 */
export function localePath(locale: string, route = ''): string {
  const cleanRoute = route === '/' ? '' : route.replace(/\/+$/, '');
  const normalized = normalizeLocale(locale);
  if (normalized === 'en') {
    return cleanRoute || '/';
  }
  return cleanRoute ? `/${normalized}${cleanRoute}` : `/${normalized}`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_ORIGIN).toString();
}

export function buildLanguageAlternates(route = ''): NonNullable<Metadata['alternates']>['languages'] {
  return {
    ar: absoluteUrl(localePath('ar', route)),
    en: absoluteUrl(localePath('en', route)),
    fr: absoluteUrl(localePath('fr', route)),
    'x-default': absoluteUrl(localePath('en', route)),
  };
}

interface PageMetadataOptions {
  locale: string;
  route: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

/**
 * Builds complete canonical, hreflang, OpenGraph, and Twitter metadata per route.
 */
export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const loc = normalizeLocale(options.locale);
  const path = localePath(loc, options.route);
  const canonical = absoluteUrl(path);
  const brand = BRAND_NAME[loc];
  const cleanTitle = cleanText(options.title);
  const cleanDesc = cleanText(options.description);
  const fullTitle = options.absoluteTitle ? cleanTitle : `${cleanTitle} | ${brand}`;
  const ogImage = options.image ? absoluteUrl(options.image) : absoluteUrl(DEFAULT_OG_IMAGE);
  const ogLocale = loc === 'ar' ? 'ar_EG' : loc === 'fr' ? 'fr_FR' : 'en_US';

  return {
    title: options.absoluteTitle ? { absolute: cleanTitle } : cleanTitle,
    description: cleanDesc,
    alternates: {
      canonical,
      languages: buildLanguageAlternates(options.route),
    },
    openGraph: {
      title: fullTitle,
      description: cleanDesc,
      url: canonical,
      siteName: brand,
      locale: ogLocale,
      type: options.type || 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: cleanDesc,
      images: [ogImage],
    },
    ...(options.noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
