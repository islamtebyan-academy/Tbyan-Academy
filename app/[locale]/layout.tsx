import React from 'react';
import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Cairo } from 'next/font/google';
import { locales } from '@/i18n';
import { GOOGLE_ADS_ID } from '@/lib/gtag';
import { BRAND_NAME, SITE_ORIGIN, normalizeLocale } from '@/lib/seo';
import '../globals.css';

// Load English/French fonts (trimmed to critical weights under Prism 60 KB budget)
const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-cormorant-next',
  display: 'swap',
  preload: false,
});

const plusJakartaUi = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-dm-sans-next',
  display: 'swap',
  preload: false,
});

// Load Arabic font (Cairo 400/600 covers headings & body cleanly under 60 KB budget)
const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['400', '600'],
  variable: '--font-cairo-next',
  display: 'swap',
  preload: false,
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = normalizeLocale(locale);
  const brand = BRAND_NAME[loc];
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: {
      default: brand,
      template: `%s | ${brand}`,
    },
    icons: {
      icon: '/app-icon.webp',
      apple: '/app-icon.webp',
    },
    verification: {
      google: 'gROGakA0rcHUKX5mkUS6r9quBcKzf-iV-ColnrKnB8s',
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  
  // Set the locale for static rendering optimization
  setRequestLocale(locale);

  // Fetch messages for next-intl provider
  const messages = await getMessages();

  const isRtl = locale === 'ar';
  const direction = isRtl ? 'rtl' : 'ltr';

  const fontClasses = isRtl
    ? cairo.variable
    : `${cormorantGaramond.variable} ${plusJakartaUi.variable}`;

  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const extraGaConfig =
    gaId && gaId !== GOOGLE_ADS_ID ? `\n  gtag('config', '${gaId}');` : '';

  const googleTagInitScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', '${GOOGLE_ADS_ID}');${extraGaConfig}
  function gtag_report_conversion(url) {
    void url;
    var now = Date.now();
    if (now - (window.__tebyanLastWaConv || 0) < 1000) return;
    window.__tebyanLastWaConv = now;
    gtag('event', 'conversion', {
      'send_to': 'AW-18440732535/PqGrCKXtsoEdEPf-nNlE',
      'transport_type': 'beacon'
    });
  }
  window.gtag_report_conversion = gtag_report_conversion;
`;

  return (
    <html lang={locale} dir={direction} className={fontClasses}>
      <head>
        {/* Single Google tag (gtag.js) for Google Ads AW-18440732535 */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        />
        <script
          id="google-tag-init"
          dangerouslySetInnerHTML={{ __html: googleTagInitScript }}
        />
      </head>
      <body className="bg-ivory text-ink min-h-screen flex flex-col justify-between selection:bg-gold/20 selection:text-gold-muted antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}


