'use client';

import React, { useEffect, useState } from 'react';
import Link from '@/components/ui/PublicLink';
import { CalendarCheck } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { gtag_report_conversion } from '@/lib/gtag';

export default function WhatsAppFloating() {
  const locale = useLocale();
  const pathname = usePathname() || '/';
  const normalizedPath = pathname.replace(/^\/(en|ar|fr)(?=\/|$)/, '') || '/';

  const isCampaign = /^\/programs\/(?:quran|arabic|islamic|quran-tajweed|quran-memorization)\/?$/.test(normalizedPath);
  const [sticky, setSticky] = useState<{ path: string; href: string } | null>(null);

  useEffect(() => {
    if (!isCampaign) return;
    const mobile = window.matchMedia('(max-width: 767px)');
    let frame = 0;
    let observed: HTMLElement | null = null;
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    function measure() {
      frame = 0;
      const anchor = document.querySelector<HTMLAnchorElement>('main a[data-campaign-hero-booking="true"]');
      if (anchor !== observed) {
        observer?.disconnect();
        observed = anchor;
        if (anchor) observer?.observe(anchor);
      }
      const href = anchor?.getAttribute('href');
      const next = mobile.matches && anchor && href && anchor.getBoundingClientRect().bottom <= 0 ? { path: pathname, href } : null;
      setSticky(prev => prev?.path === next?.path && prev?.href === next?.href ? prev : next);
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(measure);
    }
    const main = document.querySelector('main');
    const mutations = new MutationObserver(schedule);
    if (main) mutations.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    mobile.addEventListener('change', schedule);
    schedule();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      mutations.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mobile.removeEventListener('change', schedule);
    };
  }, [isCampaign, pathname]);

  const active = isCampaign && sticky?.path === pathname ? sticky : null;
  const trialLabel = locale === 'ar' ? 'احجز حصة مجانية' : locale === 'fr' ? 'Essai gratuit' : 'Book Free Trial';
  if (normalizedPath === '/book') {
    return null;
  }
  const isCatalog = /^\/programs(?:\/(?:quran|arabic|islamic|kids))?\/?$/.test(normalizedPath);
  const tooltipText =
    locale === 'ar'
      ? 'تواصل معنا عبر واتساب'
      : locale === 'fr'
        ? 'Discuter sur WhatsApp'
        : 'Chat with us on WhatsApp';

  const whatsappNumber = '201019281416';
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <>
    {active && <div aria-hidden="true" className="h-[calc(64px+env(safe-area-inset-bottom))] md:hidden" />}
    <div
      className={active ? 'fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 items-center gap-2 border-t border-[#D4A843]/35 bg-[#091521]/80 backdrop-blur-md px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(9,21,33,0.22)] md:hidden' : 'flex fixed bottom-4 left-4 lg:bottom-5 lg:left-5 z-40 items-center gap-3 flex-row'}
      dir={active && locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => gtag_report_conversion(whatsappUrl)}
        aria-label="WhatsApp Chat"
        title={tooltipText}
        className={active ? 'group flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-full bg-[#087A55] text-white px-2 text-sm font-semibold active:scale-[0.98] transition-transform' : `group ${isCatalog ? 'size-[42px] md:size-12' : 'size-12'} lg:size-13 p-0 bg-[#128C7E] bg-gradient-to-br from-[#25D366] to-[#128C7E] text-[#FFFFFF] rounded-full flex items-center justify-center shadow-[0_10px_32px_rgba(37,211,102,0.32)] relative transition-all duration-300 hover:scale-110 hover:shadow-[0_14px_40px_rgba(37,211,102,0.45)] active:scale-95 cursor-pointer`}
      >
        {!active && <span
          aria-hidden="true"
          className={`absolute ${isCatalog ? '-inset-1 md:-inset-1.5' : '-inset-1.5'} rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-25 animate-ping pointer-events-none`}
        />}
        {!active && <span
          aria-hidden="true"
          className={`absolute ${isCatalog ? '-inset-2 md:-inset-3' : '-inset-3'} rounded-full bg-gradient-to-r from-[#25D366]/45 to-[#128C7E]/45 opacity-15 animate-pulse pointer-events-none`}
        />}
        <svg
          className={`${active ? 'size-5 shrink-0' : isCatalog ? 'size-[21px] md:size-6' : 'size-6'} relative z-10 filter drop-shadow-sm transition-transform duration-300 group-hover:scale-110`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.031 2C6.479 2 2 6.478 2 12.029c0 1.91.536 3.693 1.463 5.23L2 22l4.908-1.428c1.464.843 3.142 1.328 4.937 1.328 5.551 0 10.03-4.478 10.03-10.029C22.062 6.478 17.582 2 12.03 2zm6.604 14.148c-.273.766-1.584 1.393-2.185 1.463-.547.062-1.258.093-2.032-.156-.475-.152-1.077-.384-1.848-.718-3.238-1.4-5.323-4.66-5.485-4.878-.162-.218-1.309-1.745-1.309-3.328 0-1.584.829-2.361 1.127-2.673.3-.312.656-.39.875-.39.219 0 .438.001.625.01.2.01.469-.077.734.56.28.673.969 2.373 1.053 2.54.084.167.141.362.031.583-.11.22-.162.36-.328.553-.167.193-.35.43-.5.58-.168.167-.343.349-.147.684.197.336.877 1.444 1.879 2.336 1.292 1.152 2.378 1.509 2.715 1.677.337.168.536.14.734-.093.2-.234.86-.998 1.09-1.342.23-.343.46-.28.77-.168.312.112 1.977.93 2.321 1.099.343.169.57.252.654.394.084.14.084.812-.19 1.578z" />
        </svg>
        {active && <span>WhatsApp</span>}
      </a>
      {active && <Link href={active.href} prefetch={false} className="btn-gold flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-semibold text-center leading-tight active:scale-[0.98] transition-transform"><CalendarCheck size={18} className="shrink-0" aria-hidden="true" /><span>{trialLabel}</span></Link>}
    </div>
    </>
  );
}
