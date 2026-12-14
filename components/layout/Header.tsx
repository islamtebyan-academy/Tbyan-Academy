'use client';

import React, { useState, useEffect } from 'react';
import Link from '@/components/ui/PublicLink';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { QURAN_COURSE_ORDER, quranCourse } from '@/lib/quran-courses';
import { ARABIC_COURSE_ORDER, arabicCourse } from '@/lib/arabic-courses';
import { ISLAMIC_COURSE_ORDER, islamicCourse } from '@/lib/islamic-courses';
import Logo from '../brand/Logo';
import { CalendarCheckSvg } from '../ui/AcademyIcons';
import { switchLocaleAndReload } from '@/lib/locale-nav';
import {
  Menu,
  X,
  Globe,
  ChevronDown,
  Users,
  Mail,
  FileText,
  BookOpen,
  Award,
  GraduationCap,
  CreditCard,
} from 'lucide-react';
import { localePath, normalizeLocale } from '@/lib/seo';

export default function Header() {
  const t = useTranslations('Navigation');
  const locale = useLocale();
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const [programsMenuOpen, setProgramsMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const homeUrl = localePath(locale, '/');
  const aboutUrl = localePath(locale, '/about');
  const methodUrl = localePath(locale, '/method');
  const teachersUrl = localePath(locale, '/teachers');
  const programsUrl = localePath(locale, '/programs');
  const pricingUrl = localePath(locale, '/pricing');
  const blogUrl = localePath(locale, '/blog');
  const contactUrl = localePath(locale, '/contact');
  const bookUrl = localePath(locale, '/book');

  const normalizedPath = pathname.replace(/^\/(en|ar|fr)(?=\/|$)/, '') || '/';
  const isDarkHeroRoute =
    normalizedPath === '/' ||
    normalizedPath === '/about' ||
    normalizedPath === '/pricing' ||
    normalizedPath === '/contact' ||
    normalizedPath === '/programs' ||
    normalizedPath.startsWith('/programs/') ||
    normalizedPath === '/blog' ||
    normalizedPath.startsWith('/blog/') ||
    normalizedPath.startsWith('/teachers/');

  const isTransparent = !scrolled && !mobileMenuOpen;
  const useLightInk = isDarkHeroRoute && isTransparent;

  const isAboutActive = pathname === aboutUrl || pathname === methodUrl || pathname === teachersUrl;
  const isProgramsActive = pathname === programsUrl || pathname.startsWith(`${programsUrl}/`);
  const isPricingActive = pathname === pricingUrl;
  const isBlogActive = pathname === blogUrl || pathname.startsWith(`${blogUrl}/`);
  const isContactActive = pathname === contactUrl;

  const quranLinks = QURAN_COURSE_ORDER.map(slug => ({
    name: quranCourse(normalizeLocale(locale), slug).title, href: programsUrl + '/' + slug,
  }));
  const arabicLinks = ARABIC_COURSE_ORDER.map(slug => ({
    name: arabicCourse(normalizeLocale(locale), slug).title, href: programsUrl + '/' + slug,
  }));
  const islamicLinks = ISLAMIC_COURSE_ORDER.map(slug => ({
    name: islamicCourse(normalizeLocale(locale), slug).title, href: programsUrl + '/' + slug,
  }));

  const getCoursesData = (): Array<{
    category: string;
    href: string;
    description: string;
    items: Array<{ name: string; href: string | null }>;
  }> => {
    if (locale === 'ar') {
      return [
        {
          category: 'القرآن والتجويد',
          href: `${programsUrl}?track=quran`,
          description: 'حفظ وإتقان كتاب الله بالأسانيد المتصلة.',
          items: [
            ...quranLinks,
            { name: 'القراءات المتواترة والإجازات', href: `${programsUrl}/10-qiraat` },
          ],
        },
        {
          category: 'اللغة العربية',
          href: `${programsUrl}?track=arabic`,
          description: 'فهم لغة التنزيل وبناء الملكة اللغوية.',
          items: [
            ...arabicLinks,
            { name: 'قواعد النحو والصرف (الآجرومية)', href: `${programsUrl}/arabic-grammar` },
            { name: 'البلاغة والآداب الكلاسيكية', href: `${programsUrl}/arabic-literature` },
          ],
        },
        {
          category: 'العلوم الشرعية',
          href: `${programsUrl}?track=islamic`,
          description: 'تحصيل منهجية متينة في الفقه والعقيدة.',
          items: [
            ...islamicLinks,
            { name: 'الفقه المذهبي (المذاهب الأربعة)', href: `${programsUrl}/islamic-fiqh` },
            { name: 'العقيدة الإسلامية والتوحيد', href: `${programsUrl}/islamic-creed` },
            { name: 'الحديث الشريف ومتون السنة', href: `${programsUrl}/hadith-sciences` },
          ],
        },
      ];
    }
    if (locale === 'fr') {
      return [
        {
          category: 'Coran & Tajwid',
          href: `${programsUrl}?track=quran`,
          description: 'Mémorisation et récitation sous Isnad.',
          items: [
            ...quranLinks,
            { name: 'Récitations & Ijazat certifiées', href: `${programsUrl}/10-qiraat` },
          ],
        },
        {
          category: 'Langue Arabe',
          href: `${programsUrl}?track=arabic`,
          description: 'Maîtriser la grammaire et la phonétique.',
          items: [
            ...arabicLinks,
            { name: 'Grammaire & Morphologie', href: `${programsUrl}/arabic-grammar` },
            { name: 'Rhétorique & Littérature', href: `${programsUrl}/arabic-literature` },
          ],
        },
        {
          category: 'Sciences Islamiques',
          href: `${programsUrl}?track=islamic`,
          description: 'Jurisprudence, théologie et textes.',
          items: [
            ...islamicLinks,
            { name: 'Jurisprudence (Fiqh des 4 écoles)', href: `${programsUrl}/islamic-fiqh` },
            { name: 'Théologie Islamique (Aqidah)', href: `${programsUrl}/islamic-creed` },
            { name: 'Sciences du Hadith & Tafsir', href: `${programsUrl}/hadith-sciences` },
          ],
        },
      ];
    }
    return [
      {
        category: 'Quran & Tajweed',
        href: `${programsUrl}?track=quran`,
        description: 'Memorization and recitation with Isnad.',
        items: [
          ...quranLinks,
          { name: "Ten Qira'at & Certified Ijazat", href: `${programsUrl}/10-qiraat` },
        ],
      },
      {
        category: 'Classical Arabic',
        href: `${programsUrl}?track=arabic`,
        description: 'Understand the language of the Quran.',
        items: [
          ...arabicLinks,
          { name: 'Grammar & Syntax (Nahw & Sarf)', href: `${programsUrl}/arabic-grammar` },
          { name: 'Classical Rhetoric & Literature', href: `${programsUrl}/arabic-literature` },
        ],
      },
      {
        category: 'Islamic Sciences',
        href: `${programsUrl}?track=islamic`,
        description: 'Structured foundation in Fiqh & Creed.',
        items: [
          ...islamicLinks,
          { name: 'Madhhab Jurisprudence (Fiqh)', href: `${programsUrl}/islamic-fiqh` },
          { name: 'Orthodox Islamic Creed (Aqeedah)', href: `${programsUrl}/islamic-creed` },
          { name: 'Hadith Studies & Seerah', href: `${programsUrl}/hadith-sciences` },
        ],
      },
    ];
  };

  const switchLocale = (newLocale: string) => {
    setLangDropdownOpen(false);
    setMobileMenuOpen(false);
    switchLocaleAndReload(newLocale, pathname);
  };

  const getLanguageLabel = (l: string) => {
    if (l === 'ar') return 'العربية';
    if (l === 'fr') return 'Français';
    return 'English';
  };

  const isRtl = locale === 'ar';
  const shortBookLabel = isRtl ? 'احجز الآن' : locale === 'fr' ? 'Réserver' : 'Book';

  const navLinkClass = (active: boolean) =>
    `text-[13px] font-semibold uppercase xl:tracking-wider transition-all duration-200 whitespace-nowrap inline-flex items-center gap-1.5 hover:-translate-y-[0.5px] ${
      active
        ? useLightInk
          ? 'text-[#D4A843] font-bold'
          : 'text-[#7A5C12] font-bold'
        : useLightInk
          ? 'text-[#FDFAF3]/90 hover:text-[#D4A843]'
          : 'text-[#091521]/85 hover:text-[#7A5C12]'
    }`;

  const iconTint = useLightInk ? 'text-[#D4A843]' : 'text-[#7A5C12]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent border-b border-transparent shadow-none py-3.5'
          : 'bg-[#FDFAF3]/92 backdrop-blur-xl border-b border-[#7A5C12]/20 shadow-[0_10px_36px_rgba(6,13,22,0.1)] py-2.5'
      }`}
    >
      <div className="pf-wrap">
        <div className="w-full flex items-center justify-between gap-4">
          {/* Prominent Academy Logo */}
          <Link href={homeUrl} className="group shrink-0 focus:outline-none">
            <Logo variant="horizontal" loading="eager" light={useLightInk} />
          </Link>

          {/* Desktop Navigation (Home removed — Logo returns home) */}
          <nav
            aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary Navigation'}
            className={`hidden lg:flex items-center gap-5 xl:gap-7 ${isRtl ? 'font-cairo' : 'font-dm'}`}
          >
            {/* About Us Dropdown */}
            <div
              className="relative py-1.5"
              onMouseEnter={() => setAboutMenuOpen(true)}
              onMouseLeave={() => setAboutMenuOpen(false)}
              onFocus={() => setAboutMenuOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setAboutMenuOpen(false);
                }
              }}
            >
              <Link href={aboutUrl} aria-expanded={aboutMenuOpen} className={navLinkClass(isAboutActive)}>
                <Users size={14} aria-hidden="true" className={`hidden xl:inline-block shrink-0 ${iconTint}`} />
                <span>{t('about')}</span>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${iconTint} ${aboutMenuOpen ? 'rotate-180' : ''}`}
                />
              </Link>

              {aboutMenuOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-52 z-50 animate-fade-in">
                  <div className="bg-[#FDFAF3]/96 backdrop-blur-xl border border-[#7A5C12]/25 shadow-[0_14px_42px_rgba(6,13,22,0.16)] rounded-xl py-2 overflow-hidden relative">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4A843] to-transparent" />
                    <Link
                      href={aboutUrl}
                      onClick={() => setAboutMenuOpen(false)}
                      className={`px-4 py-2.5 text-[13px] font-semibold hover:bg-[#F2ECD8] hover:text-[#7A5C12] transition-colors flex items-center gap-2 ${
                        pathname === aboutUrl ? 'text-[#7A5C12] bg-[#F2ECD8]/60 font-bold' : 'text-[#091521]'
                      }`}
                    >
                      <Users size={14} aria-hidden="true" className="text-[#7A5C12]" />
                      <span>{t('about')}</span>
                    </Link>
                    <Link
                      href={methodUrl}
                      onClick={() => setAboutMenuOpen(false)}
                      className={`px-4 py-2.5 text-[13px] font-semibold hover:bg-[#F2ECD8] hover:text-[#7A5C12] transition-colors flex items-center gap-2 ${
                        pathname === methodUrl ? 'text-[#7A5C12] bg-[#F2ECD8]/60 font-bold' : 'text-[#091521]'
                      }`}
                    >
                      <Award size={14} aria-hidden="true" className="text-[#7A5C12]" />
                      <span>{t('method')}</span>
                    </Link>
                    <Link
                      href={teachersUrl}
                      onClick={() => setAboutMenuOpen(false)}
                      className={`px-4 py-2.5 text-[13px] font-semibold hover:bg-[#F2ECD8] hover:text-[#7A5C12] transition-colors flex items-center gap-2 ${
                        pathname === teachersUrl ? 'text-[#7A5C12] bg-[#F2ECD8]/60 font-bold' : 'text-[#091521]'
                      }`}
                    >
                      <GraduationCap size={14} aria-hidden="true" className="text-[#7A5C12]" />
                      <span>{t('teachers')}</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Programs Mega-Menu Dropdown */}
            <div
              className="relative py-1.5"
              onMouseEnter={() => setProgramsMenuOpen(true)}
              onMouseLeave={() => setProgramsMenuOpen(false)}
              onFocus={() => setProgramsMenuOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setProgramsMenuOpen(false);
                }
              }}
            >
              <Link href={programsUrl} aria-expanded={programsMenuOpen} className={navLinkClass(isProgramsActive)}>
                <BookOpen size={14} aria-hidden="true" className={`hidden xl:inline-block shrink-0 ${iconTint}`} />
                <span>{t('programs')}</span>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${iconTint} ${programsMenuOpen ? 'rotate-180' : ''}`}
                />
              </Link>

              {programsMenuOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[46rem] max-w-[90vw] z-50 animate-fade-in">
                  <div className="bg-[#FDFAF3]/96 backdrop-blur-xl border border-[#7A5C12]/25 shadow-[0_18px_50px_rgba(6,13,22,0.18)] rounded-2xl p-5 overflow-hidden relative">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4A843] to-transparent" />
                    <div className="grid grid-cols-3 gap-5">
                      {getCoursesData().map((col, index) => {
                        const ColIcon = index === 0 ? BookOpen : index === 1 ? GraduationCap : Award;
                        return (
                          <div key={index} className="flex flex-col text-start">
                            <Link
                              href={col.href}
                              onClick={() => setProgramsMenuOpen(false)}
                              className="group/col flex items-center gap-2 mb-1.5"
                            >
                              <div className="p-1.5 rounded-lg bg-[#F2ECD8] text-[#7A5C12] group-hover/col:bg-[#D4A843] group-hover/col:text-[#091521] transition-colors">
                                <ColIcon size={15} aria-hidden="true" />
                              </div>
                              <span className="text-[14px] font-bold text-[#091521] group-hover/col:text-[#7A5C12] transition-colors">
                                {col.category}
                              </span>
                            </Link>
                            <p className="text-[13px] text-[#4A4035] mb-2.5 leading-snug">{col.description}</p>
                            <div className="h-[1px] bg-[#7A5C12]/20 mb-2.5" />
                            <ul className="flex flex-col gap-1.5">
                              {col.items.map((item, itemIdx) => (
                                <li key={itemIdx}>
                                  {item.href ? (
                                    <Link
                                      href={item.href}
                                      onClick={() => setProgramsMenuOpen(false)}
                                      className="text-[13px] font-medium text-[#091521] hover:text-[#7A5C12] transition-colors inline-flex items-center gap-2"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#7A5C12]" aria-hidden="true" />
                                      <span>{item.name}</span>
                                    </Link>
                                  ) : (
                                    <span className="text-[13px] font-medium text-[#4A4035]/80 inline-flex items-center gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#7A5C12]/40" aria-hidden="true" />
                                      <span>{item.name}</span>
                                    </span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-5 pt-3.5 border-t border-[#7A5C12]/20 flex items-center justify-between gap-4">
                      <span className="text-[13px] text-[#4A4035]">
                        {isRtl
                          ? 'هل تحتاج لمساعدة في تحديد مستواك الدراسي؟'
                          : 'Need help choosing your academic path?'}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <Link
                          href={programsUrl}
                          onClick={() => setProgramsMenuOpen(false)}
                          className="pf-control border border-[#7A5C12]/40 text-[#091521] hover:border-[#7A5C12] hover:text-[#7A5C12] rounded-full whitespace-nowrap"
                        >
                          {isRtl ? 'كافة البرامج' : locale === 'fr' ? 'Tous les Programmes' : 'Explore All Programs'}
                        </Link>
                        <Link
                          href={bookUrl}
              prefetch={false}
                          onClick={() => setProgramsMenuOpen(false)}
                          className="pf-control btn-gold rounded-full whitespace-nowrap"
                        >
                          {isRtl ? 'حصة مجانية' : 'Free Trial'}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href={pricingUrl} className={navLinkClass(isPricingActive)}>
              <CreditCard size={14} aria-hidden="true" className={`hidden xl:inline-block shrink-0 ${iconTint}`} />
              <span>{t('pricing')}</span>
            </Link>

            <Link href={blogUrl} className={navLinkClass(isBlogActive)}>
              <FileText size={14} aria-hidden="true" className={`hidden xl:inline-block shrink-0 ${iconTint}`} />
              <span>{t('blog')}</span>
            </Link>

            <Link href={contactUrl} className={navLinkClass(isContactActive)}>
              <Mail size={14} aria-hidden="true" className={`hidden xl:inline-block shrink-0 ${iconTint}`} />
              <span>{t('contact')}</span>
            </Link>
          </nav>

          {/* Desktop Actions: Minimal Language Switcher + Sleek Book Button with Bespoke SVG */}
          <div className={`hidden lg:flex items-center gap-3 shrink-0 ${isRtl ? 'font-cairo' : 'font-dm'}`}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                aria-expanded={langDropdownOpen}
                aria-label={isRtl ? 'تغيير اللغة' : 'Select language'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] font-bold tracking-wider rounded-full transition-colors cursor-pointer ${
                  useLightInk
                    ? 'text-[#FDFAF3]/90 hover:text-[#D4A843] hover:bg-white/10'
                    : 'text-[#091521]/85 hover:text-[#7A5C12] hover:bg-[#F2ECD8]/70'
                }`}
              >
                <Globe size={15} aria-hidden="true" className={iconTint} />
                <span>{locale.toUpperCase()}</span>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {langDropdownOpen && (
                <div
                  className={`absolute mt-2.5 w-36 rounded-xl bg-[#FDFAF3]/96 backdrop-blur-xl border border-[#7A5C12]/25 shadow-[0_12px_36px_rgba(6,13,22,0.16)] py-1.5 z-50 overflow-hidden animate-fade-in ${
                    isRtl ? 'left-0' : 'right-0'
                  }`}
                >
                  {(['en', 'fr', 'ar'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => switchLocale(lang)}
                      className={`w-full text-start px-3.5 py-2 text-[13px] font-semibold hover:bg-[#F2ECD8] hover:text-[#7A5C12] transition-colors cursor-pointer flex items-center justify-between ${
                        locale === lang ? 'text-[#7A5C12] font-bold bg-[#F2ECD8]/60' : 'text-[#091521]'
                      } ${lang === 'ar' ? 'font-cairo' : 'font-dm'}`}
                    >
                      <span>{getLanguageLabel(lang)}</span>
                      <span className="text-[11px] opacity-60 font-dm">{lang.toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              href={bookUrl}
              prefetch={false}
              className="btn-gold inline-flex items-center justify-center gap-2 h-9 px-4 rounded-full text-[12px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
            >
              <CalendarCheckSvg className="w-3.5 h-3.5 text-[#091521] shrink-0" />
              <span>{shortBookLabel}</span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link
              href={bookUrl}
              prefetch={false}
              className={`btn-gold inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-full text-[12px] font-bold whitespace-nowrap ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              <CalendarCheckSvg className="w-3.5 h-3.5 text-[#091521] shrink-0" />
              <span>{shortBookLabel}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-9 h-9 p-0 flex items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                useLightInk
                  ? 'border-[#D4A843]/45 bg-white/10 backdrop-blur-md text-[#FDFAF3] hover:border-[#D4A843]'
                  : 'border-[#7A5C12]/35 bg-[#FFFFFF]/90 text-[#091521] hover:border-[#7A5C12]'
              }`}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu (Home removed — Logo returns home) */}
        {mobileMenuOpen && (
          <div className="lg:hidden w-full border-t border-[#7A5C12]/20 mt-3 pt-3.5 animate-fade-in">
            <nav
              aria-label={isRtl ? 'قائمة الجوال' : 'Mobile Navigation'}
              className={`flex flex-col gap-2 ${isRtl ? 'font-cairo text-right' : 'font-dm text-left'}`}
            >
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className="pf-control justify-between rounded-lg bg-[#FFFFFF] border border-[#7A5C12]/20 text-[#091521] w-full cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Users size={15} aria-hidden="true" className="text-[#7A5C12]" />
                    <span>{t('about')}</span>
                  </span>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${mobileAboutOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileAboutOpen && (
                  <div className="flex flex-col gap-1 ps-4 border-s-2 border-[#7A5C12]/25 ms-2">
                    <Link
                      href={aboutUrl}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[14px] font-medium py-1.5 px-3 rounded-lg text-[#091521] hover:bg-[#F2ECD8]"
                    >
                      {t('about')}
                    </Link>
                    <Link
                      href={methodUrl}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[14px] font-medium py-1.5 px-3 rounded-lg text-[#091521] hover:bg-[#F2ECD8]"
                    >
                      {t('method')}
                    </Link>
                    <Link
                      href={teachersUrl}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[14px] font-medium py-1.5 px-3 rounded-lg text-[#091521] hover:bg-[#F2ECD8]"
                    >
                      {t('teachers')}
                    </Link>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setMobileProgramsOpen(!mobileProgramsOpen)}
                  className="pf-control justify-between rounded-lg bg-[#FFFFFF] border border-[#7A5C12]/20 text-[#091521] w-full cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen size={15} aria-hidden="true" className="text-[#7A5C12]" />
                    <span>{t('programs')}</span>
                  </span>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${mobileProgramsOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileProgramsOpen && (
                  <div className="flex flex-col gap-1 ps-4 border-s-2 border-[#7A5C12]/25 ms-2">
                    <Link
                      href={programsUrl}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[14px] font-semibold py-1.5 px-3 rounded-lg text-[#091521] hover:bg-[#F2ECD8]"
                    >
                      {isRtl ? 'كافة البرامج' : locale === 'fr' ? 'Tous les Programmes' : 'Explore All Programs'}
                    </Link>
                    {getCoursesData().map((col, idx) => (
                      <div key={idx} className="flex flex-col gap-0.5 py-1">
                        <Link
                          href={col.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-[14px] font-bold py-1.5 px-3 rounded-lg text-[#091521] hover:bg-[#F2ECD8]"
                        >
                          {col.category}
                        </Link>
                        <div className="flex flex-col gap-0.5 ps-4">
                          {col.items.map((item, itemIdx) =>
                            item.href ? (
                              <Link
                                key={itemIdx}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-[13px] font-medium py-1 px-3 rounded-lg text-[#4A4035] hover:text-[#7A5C12] hover:bg-[#F2ECD8]/60"
                              >
                                {item.name}
                              </Link>
                            ) : (
                              <span
                                key={itemIdx}
                                className="text-[13px] font-medium py-1 px-3 text-[#4A4035]/75"
                              >
                                {item.name}
                              </span>
                            ),
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href={pricingUrl}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[14px] font-semibold flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-[#F2ECD8] ${
                  isPricingActive ? 'text-[#7A5C12] font-bold' : 'text-[#091521]'
                }`}
              >
                <CreditCard size={15} aria-hidden="true" className="text-[#7A5C12]" />
                <span>{t('pricing')}</span>
              </Link>

              <Link
                href={blogUrl}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[14px] font-semibold flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-[#F2ECD8] ${
                  isBlogActive ? 'text-[#7A5C12] font-bold' : 'text-[#091521]'
                }`}
              >
                <FileText size={15} aria-hidden="true" className="text-[#7A5C12]" />
                <span>{t('blog')}</span>
              </Link>

              <Link
                href={contactUrl}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[14px] font-semibold flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-[#F2ECD8] ${
                  isContactActive ? 'text-[#7A5C12] font-bold' : 'text-[#091521]'
                }`}
              >
                <Mail size={15} aria-hidden="true" className="text-[#7A5C12]" />
                <span>{t('contact')}</span>
              </Link>

              {/* Compact Language Picker inside Mobile Drawer */}
              <div className="pt-2.5 mt-1 border-t border-[#7A5C12]/20 flex items-center gap-2">
                {(['en', 'fr', 'ar'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => switchLocale(lang)}
                    className={`h-8 px-3 text-[12px] font-bold rounded-full border cursor-pointer transition-colors ${
                      locale === lang
                        ? 'bg-[#091521] text-[#D4A843] border-[#091521]'
                        : 'bg-[#FFFFFF] text-[#091521] border-[#7A5C12]/30 hover:border-[#7A5C12]'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
