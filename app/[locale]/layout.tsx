import React from 'react';
import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Lora, Plus_Jakarta_Sans, Amiri, Noto_Naskh_Arabic, Cairo } from 'next/font/google';
import { locales } from '@/i18n';
import { GOOGLE_ADS_ID } from '@/lib/gtag';
import '../globals.css';

// Load English/French fonts
const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-cormorant-next',
  display: 'swap',
  preload: false,
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lora-next',
  display: 'swap',
  preload: false,
});

const plusJakartaUi = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans-next',
  display: 'swap',
  preload: false,
});

// Load Arabic fonts
const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri-next',
  display: 'swap',
  preload: false,
});

const notoArabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-noto-arabic-next',
  display: 'swap',
  preload: false,
});

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-cairo-next',
  display: 'swap',
  preload: false,
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === 'ar' 
      ? 'أكاديمية إسلام تبيان — دروس مباشرة 1-على-1 في القرآن والعربية'
      : 'Islam Tebyan Academy — Live Quran & Arabic Classes',
    description: locale === 'ar'
      ? 'دروس مباشرة 1-على-1 في القرآن الكريم واللغة العربية والعلوم الشرعية مع نخبة من العلماء المعتمدين.'
      : 'Premium 1-on-1 Quran, Arabic & Islamic Studies. Live Zoom with certified scholars. Arabic, English & French.',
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
    ? `${amiri.variable} ${notoArabic.variable} ${cairo.variable}`
    : `${cormorantGaramond.variable} ${lora.variable} ${plusJakartaUi.variable}`;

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


