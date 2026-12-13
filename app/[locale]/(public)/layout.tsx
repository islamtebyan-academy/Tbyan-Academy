import { GOOGLE_ADS_ID } from '@/lib/gtag';
import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloating from '@/components/ui/WhatsAppFloating';
import { createStaticClient } from '@/lib/supabase/server';

export const revalidate = 600;

interface PublicLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function PublicLayout({ children, params }: PublicLayoutProps) {
  const { locale } = await params;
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

  let footerVerse = undefined;

  try {
    const supabase = createStaticClient();
    const { data: setting } = await supabase
      .from('settings')
      .select('value')
      .eq('key', 'footer_verse')
      .abortSignal(AbortSignal.timeout(4000))
      .single();

    if (setting && setting.value) {
      footerVerse = setting.value[locale] || setting.value['en'] || undefined;
    }
  } catch (e) {
    console.error('Failed to load footer verse from settings:', e);
  }

  return (
    <>
      {/* Single Google tag (gtag.js) for Google Ads AW-18440732535 */}
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
      />
      <script
        id="google-tag-init"
        dangerouslySetInnerHTML={{ __html: googleTagInitScript }}
      />
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer verseOverride={footerVerse} />
      <WhatsAppFloating />
    </>
  );
}
