'use client';

import MotionLoop from '@/components/ui/MotionLoop';
import React from 'react';
import Link from '@/components/ui/PublicLink';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Logo from '../brand/Logo';
import { CalendarCheckSvg } from '../ui/AcademyIcons';
import { Globe, Mail, Phone, MapPin, ArrowLeft, ArrowRight } from 'lucide-react';
import { gtag_report_conversion } from '@/lib/gtag';
import { SUPPORT_EMAIL, localePath } from '@/lib/seo';
import { switchLocaleAndReload } from '@/lib/locale-nav';

export default function Footer({ verseOverride }: { verseOverride?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  const isRtl = locale === 'ar';

  const switchLocale = (newLocale: string) => {
    switchLocaleAndReload(newLocale, pathname);
  };

  const whatsappUrl = 'https://wa.me/201019281416';

  return (
    <footer className="relative z-10 bg-[#091521] text-[#F2ECD8] border-t border-[#D4A843]/30 dark-pattern-overlay overflow-hidden">
      {/* Ambient pulsing glow behind footer glass card */}
      <MotionLoop
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-[#D4A843]/[0.07] blur-[110px] animate-soft-pulse pointer-events-none"
      />

      {/* Signature Animated Gold Shimmer Top Hairline */}
      <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none">
        <MotionLoop className="w-full h-full bg-gradient-to-r from-transparent via-[#D4A843]/60 via-white/85 via-[#F2ECD8]/75 via-[#D4A843]/60 to-transparent bg-[length:200%_100%] animate-gold-shimmer" />
      </div>

      <div className="pf-wrap relative z-10 pt-12 pb-14">
        {/* Tier 1: Brand Statement, Quranic Verse & Primary Invitation (Glassmorphic) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="glass-dark-card border border-[#D4A843]/30 rounded-3xl p-6 md:p-7 mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_45px_rgba(0,0,0,0.3)]"
        >
          <div className="flex flex-col gap-3.5 max-w-2xl text-start">
            <Logo variant="horizontal" loading="lazy" light={true} />
            <blockquote
              className={`border-s-2 border-[#D4A843] ps-4 text-[14px] leading-relaxed pf-measure italic text-[#F2ECD8]/90 ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {verseOverride || t('Footer.verse')}
            </blockquote>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0 w-full lg:w-auto">
            <Link
              href={localePath(locale, '/book')}
              className={`group pf-control btn-gold rounded-full uppercase tracking-wider w-full sm:w-auto whitespace-nowrap hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              <CalendarCheckSvg className="w-4 h-4 shrink-0 text-[#091521]" />
              <span>{t('Navigation.bookTrial')}</span>
              {isRtl ? (
                <ArrowLeft size={15} aria-hidden="true" className="shrink-0 text-[#091521] transition-transform duration-200 group-hover:-translate-x-1" />
              ) : (
                <ArrowRight size={15} aria-hidden="true" className="shrink-0 text-[#091521] transition-transform duration-200 group-hover:translate-x-1" />
              )}
            </Link>

            {/* Unified Site-Palette Social Media Row (WhatsApp wired to gtag_report_conversion) */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.facebook.com/profile.php?id=61590678633766"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 p-0 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#D4A843]/35 flex items-center justify-center text-[#F2ECD8] hover:bg-[#D4A843] hover:text-[#091521] hover:border-[#D4A843] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(212,168,67,0.35)] transition-all duration-300"
                aria-label="Facebook"
                title="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/@TebianIslam"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 p-0 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#D4A843]/35 flex items-center justify-center text-[#F2ECD8] hover:bg-[#D4A843] hover:text-[#091521] hover:border-[#D4A843] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(212,168,67,0.35)] transition-all duration-300"
                aria-label="YouTube"
                title="YouTube"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/islamtebyan/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 p-0 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#D4A843]/35 flex items-center justify-center text-[#F2ECD8] hover:bg-[#D4A843] hover:text-[#091521] hover:border-[#D4A843] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(212,168,67,0.35)] transition-all duration-300"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.01 3.71.054.937.04 1.612.189 2.186.411a4.87 4.87 0 012.026 2.026c.222.574.372 1.249.412 2.186.04.927.054 1.28.054 3.71 0 2.43-.01 2.784-.054 3.71-.04.937-.189 1.613-.412 2.186a4.87 4.87 0 01-2.026 2.026c-.574.222-1.249.372-2.186.412-.927.04-1.28.054-3.71.054s-2.784-.01-3.71-.054c-.937-.04-1.613-.189-2.186-.412a4.87 4.87 0 01-2.026-2.026c-.222-.574-.372-1.249-.412-2.186-.04-.927-.054-1.28-.054-3.71 0-2.43.01-2.784.054-3.71.04-.937.189-1.613.412-2.186a4.87 4.87 0 012.026-2.026c.574-.222 1.249-.372 2.186-.412.927-.04 1.28-.054 3.71-.054zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.827-8a1 1 0 11-2 0 1 1 0 012 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>

              <a
                href="https://www.tiktok.com/@isalm_tebyan/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 p-0 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#D4A843]/35 flex items-center justify-center text-[#F2ECD8] hover:bg-[#D4A843] hover:text-[#091521] hover:border-[#D4A843] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(212,168,67,0.35)] transition-all duration-300"
                aria-label="TikTok"
                title="TikTok"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .8.11V9.4a6.27 6.27 0 0 0-3.11.84 6.35 6.35 0 0 0-3.3 5.3 6.35 6.35 0 0 0 10.79 4.9 6.3 6.3 0 0 0 1.96-4.51V8.58a10.81 10.81 0 0 0 6.33 2.01V7.18a7.81 7.81 0 0 1-4.61-2.5z" />
                </svg>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => gtag_report_conversion(whatsappUrl)}
                className="w-10 h-10 p-0 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#D4A843]/35 flex items-center justify-center text-[#F2ECD8] hover:bg-[#D4A843] hover:text-[#091521] hover:border-[#D4A843] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(212,168,67,0.35)] transition-all duration-300"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 2C6.479 2 2 6.478 2 12.029c0 1.91.536 3.693 1.463 5.23L2 22l4.908-1.428c1.464.843 3.142 1.328 4.937 1.328 5.551 0 10.03-4.478 10.03-10.029C22.062 6.478 17.582 2 12.03 2zm6.604 14.148c-.273.766-1.584 1.393-2.185 1.463-.547.062-1.258.093-2.032-.156-.475-.152-1.077-.384-1.848-.718-3.238-1.4-5.323-4.66-5.485-4.878-.162-.218-1.309-1.745-1.309-3.328 0-1.584.829-2.361 1.127-2.673.3-.312.656-.39.875-.39.219 0 .438.001.625.01.2.01.469-.077.734.56.28.673.969 2.373 1.053 2.54.084.167.141.362.031.583-.11.22-.162.36-.328.553-.167.193-.35.43-.5.58-.168.167-.343.349-.147.684.197.336.877 1.444 1.879 2.336 1.292 1.152 2.378 1.509 2.715 1.677.337.168.536.14.734-.093.2-.234.86-.998 1.09-1.342.23-.343.46-.28.77-.168.312.112 1.977.93 2.321 1.099.343.169.57.252.654.394.084.14.084.812-.19 1.578z" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Tier 2: Architectural 3-Column Directory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-[#D4A843]/20 text-start">
          {/* Column 1: Academic Paths */}
          <div className="flex flex-col gap-3.5">
            <p
              className={`text-[13px] uppercase tracking-[0.16em] text-[#D4A843] font-bold ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {t('Footer.quickLinks')}
            </p>
            <ul className={`flex flex-col gap-2.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {[
                { href: '/programs', label: t('Navigation.programs') },
                { href: '/method', label: t('Navigation.method') },
                { href: '/teachers', label: t('Navigation.teachers') },
                { href: '/pricing', label: t('Navigation.pricing') },
                { href: '/blog', label: t('Navigation.blog') },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="group text-[14px] inline-flex items-center gap-2 text-[#F2ECD8]/90 hover:text-[#D4A843] transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]/60 group-hover:bg-[#D4A843] transition-colors" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Admissions & Direct Contact */}
          <div className="flex flex-col gap-3.5">
            <p
              className={`text-[13px] uppercase tracking-[0.16em] text-[#D4A843] font-bold ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {t('Navigation.contact')}
            </p>
            <ul className={`flex flex-col gap-2.5 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              <li>
                <Link
                  href={localePath(locale, '/contact')}
                  className="group text-[14px] inline-flex items-center gap-2 text-[#F2ECD8]/90 hover:text-[#D4A843] transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]/60 group-hover:bg-[#D4A843]" aria-hidden="true" />
                  <span>{t('Navigation.contact')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, '/about')}
                  className="group text-[14px] inline-flex items-center gap-2 text-[#F2ECD8]/90 hover:text-[#D4A843] transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]/60 group-hover:bg-[#D4A843]" aria-hidden="true" />
                  <span>{t('Navigation.about')}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, '/faq')}
                  className="group text-[14px] inline-flex items-center gap-2 text-[#F2ECD8]/90 hover:text-[#D4A843] transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]/60 group-hover:bg-[#D4A843]" aria-hidden="true" />
                  <span>{locale === 'ar' ? 'الأسئلة الشائعة' : locale === 'fr' ? 'Questions fréquentes' : 'FAQ'}</span>
                </Link>
              </li>
              <li className="pt-3 border-t border-[#D4A843]/20 flex flex-col gap-2">
                <a
                  href="tel:+201019281416"
                  dir="ltr"
                  className="text-[14px] inline-flex items-center gap-2 text-[#F2ECD8]/90 hover:text-[#D4A843] transition-colors font-dm w-fit"
                >
                  <Phone size={14} aria-hidden="true" className="text-[#D4A843] shrink-0" />
                  <span>+20 101 928 1416</span>
                </a>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  dir="ltr"
                  className="text-[14px] inline-flex items-center gap-2 text-[#F2ECD8]/90 hover:text-[#D4A843] transition-colors font-dm break-all w-fit"
                >
                  <Mail size={14} aria-hidden="true" className="text-[#D4A843] shrink-0" />
                  <span>{SUPPORT_EMAIL}</span>
                </a>
                <span className="text-[14px] inline-flex items-center gap-2 text-[#DDD0B3]">
                  <MapPin size={14} aria-hidden="true" className="text-[#D4A843] shrink-0" />
                  <span>
                    {isRtl
                      ? 'القاهرة، مصر · حصص 24 ساعة وفق منطقتك الزمنية'
                      : locale === 'fr'
                        ? 'Le Caire · Cours 24h/24 selon votre fuseau'
                        : 'Cairo, Egypt · Classes 24/7 (Any Timezone)'}
                  </span>
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Language & Institutional Standard */}
          <div className="flex flex-col gap-3.5">
            <p
              className={`text-[13px] uppercase tracking-[0.16em] text-[#D4A843] font-bold ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {locale === 'ar' ? 'اللغة' : locale === 'fr' ? 'Langue' : 'Language'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Globe size={15} className="text-[#D4A843] shrink-0" aria-hidden="true" />
              {(['en', 'fr', 'ar'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={locale === lang}
                  lang={lang}
                  onClick={() => switchLocale(lang)}
                  className={`h-8 px-3 text-[12px] font-bold rounded-full border transition-all duration-200 cursor-pointer ${
                    locale === lang
                      ? 'bg-[#D4A843] text-[#091521] border-[#D4A843]'
                      : 'bg-[#122038] text-[#E9C66C] border-[#D4A843]/75 hover:bg-[#D4A843] hover:text-[#091521]'
                  } ${lang === 'ar' ? 'font-cairo' : 'font-dm'}`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <p className={`text-[14px] text-[#DDD0B3] leading-relaxed ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {isRtl
                ? 'دروس فردية مباشرة مع خريجي جامعة الأزهر الشريف.'
                : locale === 'fr'
                  ? "Cours 1-à-1 en direct avec des diplômés d'Al-Azhar."
                  : 'Live 1-on-1 classes taught by Al-Azhar scholars.'}
            </p>
          </div>
        </div>

        {/* Tier 3: Clean Legal Footer Row (Google OAuth Disclosure removed) */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4 text-center md:text-start">
          <p className={`text-[11px] sm:text-[12px] md:text-[13px] text-[#F2ECD8]/85 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            {isRtl
              ? `© ${currentYear} أكاديمية إسلام تبيان. جميع الحقوق محفوظة.`
              : locale === 'fr'
                ? `© ${currentYear} Académie Islam Tebyan. Tous droits réservés.`
                : `© ${currentYear} Islam Tebyan Academy. All rights reserved.`}
          </p>
          <div className={`flex flex-nowrap md:flex-wrap justify-center md:justify-start items-center gap-4 md:gap-6 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            <Link
              href={localePath(locale, '/privacy')}
              className="text-[12px] md:text-[13px] whitespace-nowrap md:whitespace-normal text-[#F2ECD8]/85 hover:text-[#D4A843] transition-colors"
            >
              <span className="md:hidden">{isRtl ? 'سياسة الخصوصية' : locale === 'fr' ? 'Confidentialité' : 'Privacy Policy'}</span>
              <span className="hidden md:inline">{t('Footer.privacy')}</span>
            </Link>
            <Link
              href={localePath(locale, '/terms')}
              className="text-[12px] md:text-[13px] whitespace-nowrap md:whitespace-normal text-[#F2ECD8]/85 hover:text-[#D4A843] transition-colors"
            >
              <span className="md:hidden">{isRtl ? 'شروط الاستخدام' : locale === 'fr' ? 'Conditions d’utilisation' : 'Terms of Service'}</span>
              <span className="hidden md:inline">{t('Footer.terms')}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
