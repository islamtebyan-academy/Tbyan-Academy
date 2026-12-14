import MotionLoop from '@/components/ui/MotionLoop';
import React from 'react';
import Link from '@/components/ui/PublicLink';
import { useLocale, useTranslations } from 'next-intl';
import ParallaxBackground from '../ui/ParallaxBackground';
import { CalendarCheckSvg, ManuscriptOpenSvg } from '../ui/AcademyIcons';
import { localePath } from '@/lib/seo';

interface HeroProps {
  taglineOverride?: string;
  headlineOverride?: string;
  descriptionOverride?: string;
  bgImageOverride?: string;
  ctaPrimaryOverride?: string;
  ctaSecondaryOverride?: string;
  stat1ValueOverride?: string;
  stat1LabelOverride?: string;
  stat2ValueOverride?: string;
  stat2LabelOverride?: string;
  stat3ValueOverride?: string;
  stat3LabelOverride?: string;
  stat4ValueOverride?: string;
  stat4LabelOverride?: string;
}

function formatCompactHoursStat(raw?: string): string {
  const val = (raw || '').trim();
  if (!val) return '25K+';
  if (/^25[,.]?000\+?$/i.test(val) || /^\+?25[,.]?000$/i.test(val)) {
    return '25K+';
  }
  return val;
}

export default function Hero({
  taglineOverride,
  headlineOverride,
  descriptionOverride,
  bgImageOverride,
  ctaPrimaryOverride,
  ctaSecondaryOverride,
  stat1ValueOverride,
  stat1LabelOverride,
  stat2ValueOverride,
  stat2LabelOverride,
  stat3ValueOverride,
  stat3LabelOverride,
  stat4ValueOverride,
  stat4LabelOverride,
}: HeroProps) {
  const t = useTranslations('Hero');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const safeHeadlineOverride =
    headlineOverride && headlineOverride.trim().length <= 36 ? headlineOverride.trim() : undefined;

  const conciseDescription =
    descriptionOverride && descriptionOverride.trim().length <= 165
      ? descriptionOverride.trim()
      : t('description');

  const hoursStat = formatCompactHoursStat(stat3ValueOverride);

  return (
    <section className="relative bg-[#091521] min-h-screen pt-28 md:pt-32 pb-0 flex flex-col justify-between overflow-hidden">
      {/* Full-Bleed Calligraphic Background with Smooth Native Desktop Parallax */}
      <ParallaxBackground
        src={bgImageOverride || '/hero-pc-bg.webp'}
        className="md:bg-[length:100%_100%]"
      />

      {/* Ambient Midnight Gradient Overlay for Text Readability */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none z-0 ${
          isRtl
            ? 'bg-gradient-to-b from-[#091521]/82 via-[#091521]/55 to-[#091521]/35 lg:bg-gradient-to-l lg:from-[#091521]/82 lg:via-[#091521]/52 lg:to-[#091521]/25'
            : 'bg-gradient-to-b from-[#091521]/82 via-[#091521]/55 to-[#091521]/35 lg:bg-gradient-to-r lg:from-[#091521]/82 lg:via-[#091521]/52 lg:to-[#091521]/25'
        }`}
      />

      {/* Ambient Subtle Pulsing Gold Glow */}
      <MotionLoop
        aria-hidden="true"
        className="absolute top-1/4 start-1/4 w-[380px] h-[380px] rounded-full bg-[#D4A843]/[0.06] blur-[120px] animate-soft-pulse pointer-events-none z-0"
      />

      {/* Editorial Hero Column — widened so headline sits on ONE commanding line */}
      <div className="pf-wrap w-full flex-grow flex items-center py-8 md:py-12 relative z-10">
        <div className="w-full max-w-5xl flex flex-col text-start">
          {/* Tagline with live subtle gold pulse dot */}
          <div className="inline-flex items-center gap-2.5 mb-4 animate-fade-up">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <MotionLoop as="span" className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A843] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4A843]" />
            </span>
            <span
              className={`text-[12px] uppercase tracking-[0.2em] text-[#D4A843] font-bold cursor-default transition-transform duration-200 hover:translate-x-1 rtl:hover:-translate-x-1 ${
                isRtl ? 'font-cairo' : 'font-dm'
              }`}
            >
              {taglineOverride || t('tagline')}
            </span>
          </div>

          {/* Single-Line Desktop Main Title */}
          <h1
            className={`group text-[clamp(2rem,3.45vw,3.35rem)] leading-[1.16] text-[#FDFAF3] mb-4 cursor-default lg:whitespace-nowrap animate-fade-up [animation-delay:120ms] ${
              isRtl ? 'font-amiri font-bold' : 'font-cormorant font-bold'
            }`}
          >
            {safeHeadlineOverride ? (
              <span>{safeHeadlineOverride}</span>
            ) : isRtl ? (
              <span>
                {t('headlineTextBefore')}{' '}
                <span className="text-shimmer font-bold">{t('headlineHighlight')}</span>
                {t('headlineTextAfter') ? ` ${t('headlineTextAfter')}` : ''}
              </span>
            ) : (
              <span>
                {t('headlineTextBefore')}{' '}
                <span className="text-shimmer font-bold italic">{t('headlineHighlight')}</span>
                {t('headlineTextAfter') ? ` ${t('headlineTextAfter')}` : ''}
              </span>
            )}
          </h1>

          {/* Smarter, Wider, Tighter Description (<= 2-3 lines, sleek 14-15px) */}
          <p
            className={`text-[14px] md:text-[15px] leading-[1.7] max-w-2xl text-[#F2ECD8]/90 mb-7 cursor-default transition-colors duration-300 hover:text-[#FDFAF3] animate-fade-up [animation-delay:240ms] ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {conciseDescription}
          </p>

          {/* Sleek Action Buttons with Custom Bespoke SVGs & Frosted Glass */}
          <div
            className={`flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center w-full sm:w-auto animate-fade-up [animation-delay:360ms] ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            <Link
              href={localePath(locale, '/book')}
              className="group btn-gold inline-flex items-center justify-center gap-2.5 h-10 px-6 rounded-full text-[13px] font-bold uppercase tracking-wider text-center transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
            >
              <CalendarCheckSvg className="w-4 h-4 text-[#091521] shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span className="whitespace-nowrap">{ctaPrimaryOverride || t('ctaPrimary')}</span>
            </Link>
            <Link
              href={localePath(locale, '/method')}
              className="group inline-flex items-center justify-center gap-2.5 h-10 px-6 rounded-full text-[13px] font-semibold uppercase tracking-wider border border-[#D4A843]/60 bg-white/[0.07] backdrop-blur-md text-[#FDFAF3] hover:border-[#D4A843] hover:bg-[#D4A843]/15 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
            >
              <ManuscriptOpenSvg className="w-4 h-4 text-[#D4A843] shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span className="whitespace-nowrap">{ctaSecondaryOverride || t('ctaSecondary')}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Restored Real Frosted Glass Stats Strip + Compact 25K+ + Animated Shimmer Hairline */}
      <div className="relative z-10 w-full border-t border-[#D4A843]/30 glass-stats-bar">
        <div className="pf-wrap pt-5 pb-16 lg:py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {[
              { value: stat1ValueOverride || '32+', label: stat1LabelOverride || t('statStudents') },
              { value: stat2ValueOverride || '40+', label: stat2LabelOverride || t('statTeachers') },
              { value: hoursStat, label: stat3LabelOverride || t('statHours') },
              { value: stat4ValueOverride || '4.9/5', label: stat4LabelOverride || t('statRating') },
            ].map((stat, i) => (
              <div
                key={i}
                className={`group flex flex-col text-start border-[#D4A843]/30 ps-4 md:ps-5 min-w-0 transition-transform duration-300 hover:-translate-y-0.5 ${
                  i === 0
                    ? 'border-s-0'
                    : i % 2 === 0
                      ? 'border-s-0 md:border-s'
                      : 'border-s'
                }`}
              >
                <span
                  dir="ltr"
                  className="text-2xl md:text-[28px] font-bold font-cormorant text-[#D4A843] tabular-nums leading-none mb-1.5 w-fit transition-colors duration-300 group-hover:text-[#F2ECD8]"
                >
                  {stat.value}
                </span>
                <span
                  className={`text-[12px] md:text-[13px] text-[#F2ECD8]/85 font-medium leading-snug ${
                    isRtl ? 'font-cairo' : 'font-dm'
                  }`}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Animated bottom gold shimmer border */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none">
          <MotionLoop className="w-full h-full bg-gradient-to-r from-transparent via-[#D4A843]/60 via-white/85 via-[#F2ECD8]/75 via-[#D4A843]/60 to-transparent bg-[length:200%_100%] animate-gold-shimmer" />
        </div>
      </div>
    </section>
  );
}
