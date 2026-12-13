import React from 'react';
import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Cairo } from 'next/font/google';
import { locales } from '@/i18n';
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

  return (
    <html lang={locale} dir={direction} className={fontClasses}>
      <body className="bg-ivory text-ink min-h-screen flex flex-col justify-between selection:bg-gold/20 selection:text-gold-muted antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}


