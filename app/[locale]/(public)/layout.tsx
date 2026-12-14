import { GOOGLE_ADS_ID } from '@/lib/gtag';
import React from 'react';
import Header from '@/components/layout/Header';
import GoogleTagRoute from '@/components/ui/GoogleTagRoute';
import { DEFERRED_PROGRAM_PATHS, DEFERRED_PROGRAM_TRACKS } from '@/lib/google-tag-route';
import Footer from '@/components/layout/Footer';
import WhatsAppFloating from '@/components/ui/WhatsAppFloating';
import { createStaticClient } from '@/lib/supabase/server';

export const revalidate = 86400;

interface PublicLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function PublicLayout({ children, params }: PublicLayoutProps) {
  const { locale } = await params;
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const extraGaConfig =
    gaId && gaId !== GOOGLE_ADS_ID ? `\n  gtag('config', '${gaId}');` : '';

  // Keep the event queue synchronous; delay only the external library.
  const googleTagInitScript = `
  (function() {
  if (window.__tebyanLoadGoogleTag) return;
  function isDeferred(pathname, search) {
    var path = pathname.replace(/^\\/(?:en|ar|fr)(?=\\/|$)/, '').replace(/\\/$/, '');
    if (${JSON.stringify(DEFERRED_PROGRAM_PATHS)}.includes(path)) return true;
    if (path !== '/programs') return false;
    var track = new URLSearchParams(search).get('track');
    return ${JSON.stringify(DEFERRED_PROGRAM_TRACKS)}.includes(track);
  }
  window.__tebyanLandingSearch = window.location.search;
  function loadGoogleTag() {
    if (document.getElementById('tebyan-google-tag')) return;
    var script = document.createElement('script');
    script.id = 'tebyan-google-tag';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}';
    script.onerror = function() { script.remove(); };
    document.head.appendChild(script);
  }
  window.__tebyanLoadGoogleTag = loadGoogleTag;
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
    loadGoogleTag();
    gtag('event', 'conversion', {
      'send_to': 'AW-18440732535/PqGrCKXtsoEdEPf-nNlE',
      'transport_type': 'beacon'
    });
  }
  window.gtag_report_conversion = gtag_report_conversion;
  if (!isDeferred(window.location.pathname, window.location.search)) {
    loadGoogleTag();
  } else {
    // Equivalent to lazyOnload: wait for window load, then browser idle.
    function scheduleGoogleTag() {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(loadGoogleTag, { timeout: 2000 });
      } else {
        window.setTimeout(loadGoogleTag, 1);
      }
    }
    if (document.readyState === 'complete') scheduleGoogleTag();
    else window.addEventListener('load', scheduleGoogleTag, { once: true });
    // Start before an early route change, so conversions never wait for idle.
    document.addEventListener('click', function(event) {
      var anchor = event.target && event.target.closest && event.target.closest('a[href]');
      if (!anchor) return;
      try {
        var url = new URL(anchor.href, window.location.href);
        if (url.origin === window.location.origin &&
            !isDeferred(url.pathname, url.search)) loadGoogleTag();
      } catch (_) {}
    }, true);
  }
  })();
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
      {/* Single Google tag for Ads and GA; route-aware lazy/eager loader. */}
      <script
        id="google-tag-init"
        dangerouslySetInnerHTML={{ __html: googleTagInitScript }}
      />
      <GoogleTagRoute />
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer verseOverride={footerVerse} />
      <WhatsAppFloating />
    </>
  );
}
