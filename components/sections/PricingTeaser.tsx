'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Check, Calendar, RotateCcw, ShieldCheck } from 'lucide-react';
import { localePath } from '@/lib/seo';

interface PricingTeaserProps {
  titleOverride?: string;
  subtitleOverride?: string;
  trialRefundPolicyTitleOverride?: string;
  trialRefundPolicyDescOverride?: string;
  pricingPlan1Name?: string;
  pricingPlan1Desc?: string;
  pricingPlan1Feat1?: string;
  pricingPlan1Feat2?: string;
  pricingPlan1Feat3?: string;
  pricingPlan1Feat4?: string;
  pricingPlan1Price30?: string;
  pricingPlan1Price45?: string;
  pricingPlan1Price60?: string;
  pricingPlan2Name?: string;
  pricingPlan2Desc?: string;
  pricingPlan2Feat1?: string;
  pricingPlan2Feat2?: string;
  pricingPlan2Feat3?: string;
  pricingPlan2Feat4?: string;
  pricingPlan2Price30?: string;
  pricingPlan2Price45?: string;
  pricingPlan2Price60?: string;
  pricingPlan3Name?: string;
  pricingPlan3Desc?: string;
  pricingPlan3Feat1?: string;
  pricingPlan3Feat2?: string;
  pricingPlan3Feat3?: string;
  pricingPlan3Feat4?: string;
  pricingPlan3Price30?: string;
  pricingPlan3Price45?: string;
  pricingPlan3Price60?: string;
}

export default function PricingTeaser({
  titleOverride,
  subtitleOverride,
  trialRefundPolicyTitleOverride,
  trialRefundPolicyDescOverride,
  pricingPlan1Name,
  pricingPlan1Desc,
  pricingPlan1Feat1,
  pricingPlan1Feat2,
  pricingPlan1Feat3,
  pricingPlan1Feat4,
  pricingPlan1Price30,
  pricingPlan1Price45,
  pricingPlan1Price60,
  pricingPlan2Name,
  pricingPlan2Desc,
  pricingPlan2Feat1,
  pricingPlan2Feat2,
  pricingPlan2Feat3,
  pricingPlan2Feat4,
  pricingPlan2Price30,
  pricingPlan2Price45,
  pricingPlan2Price60,
  pricingPlan3Name,
  pricingPlan3Desc,
  pricingPlan3Feat1,
  pricingPlan3Feat2,
  pricingPlan3Feat3,
  pricingPlan3Feat4,
  pricingPlan3Price30,
  pricingPlan3Price45,
  pricingPlan3Price60,
}: PricingTeaserProps) {
  const t = useTranslations('Pricing');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const [classDuration, setClassDuration] = useState<'30' | '45' | '60'>('30');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');

  const prices = {
    '30': {
      starter: { monthly: 10, quarterly: 27 },
      optimal: { monthly: 20, quarterly: 54 },
      intensive: { monthly: 30, quarterly: 81 },
    },
    '45': {
      starter: { monthly: 15, quarterly: 40.5 },
      optimal: { monthly: 30, quarterly: 81 },
      intensive: { monthly: 45, quarterly: 121.5 },
    },
    '60': {
      starter: { monthly: 20, quarterly: 54 },
      optimal: { monthly: 40, quarterly: 108 },
      intensive: { monthly: 60, quarterly: 162 },
    },
  };

  const labels = {
    ar: {
      equivalent: 'ما يعادل',
      perMonth: 'شهريا',
      save: 'وفر',
      cycle: 'ربع سنوي',
      perSessionUnit: 'الحصة',
      billingCycleLabel: 'خطة الفوترة',
      durationLabel: 'مدة الحصة الفردية',
      monthlyLabel: 'دفع شهري',
      quarterlyLabel: 'ربع سنوي',
    },
    en: {
      equivalent: 'equiv.',
      perMonth: 'month',
      save: 'Save',
      cycle: 'quarter',
      perSessionUnit: 'class',
      billingCycleLabel: 'Billing Cycle',
      durationLabel: 'Class Duration',
      monthlyLabel: 'Monthly',
      quarterlyLabel: 'Quarterly',
    },
    fr: {
      equivalent: 'équiv.',
      perMonth: 'mois',
      save: 'Économisez',
      cycle: 'trimestre',
      perSessionUnit: 'séance',
      billingCycleLabel: 'Périodicité',
      durationLabel: 'Durée du cours',
      monthlyLabel: 'Mensuel',
      quarterlyLabel: 'Trimestriel',
    },
  };

  const l = labels[locale as keyof typeof labels] || labels.en;

  const compactDesc = (text: string, maxChars = 54) => {
    const clean = text.trim();
    if (clean.length <= maxChars) return clean;
    const cut = clean.slice(0, maxChars - 1);
    const sp = cut.lastIndexOf(' ');
    return `${(sp > 24 ? cut.slice(0, sp) : cut).replace(/[،,.;:\s]+$/, '')}.`;
  };

  const packages = [
    {
      id: 'starter' as const,
      name: pricingPlan1Name || t('starterName'),
      desc: compactDesc(pricingPlan1Desc || t('starterDesc')),
      frequency: isRtl ? 'حصة أسبوعيا' : locale === 'fr' ? '1 séance / semaine' : '1 session / week',
      features: [
        pricingPlan1Feat1 || (isRtl ? 'حصة تفاعلية فردية' : locale === 'fr' ? 'Leçon privée 1-à-1' : 'Private 1-on-1 lesson'),
        pricingPlan1Feat2 || (isRtl ? 'تقييم النطق والتلاوة' : locale === 'fr' ? 'Évaluation de récitation' : 'Recitation evaluation'),
        pricingPlan1Feat3 || (isRtl ? 'خطة دراسية مخصصة' : locale === 'fr' ? 'Plan d\'étude dédié' : 'Tailored study plan'),
        pricingPlan1Feat4 || (isRtl ? 'تنسيق كامل للمواعيد' : locale === 'fr' ? 'Coordination complète' : 'Coordinator support'),
      ].filter(Boolean),
      featured: false,
    },
    {
      id: 'optimal' as const,
      name: pricingPlan2Name || t('optimalName'),
      desc: compactDesc(pricingPlan2Desc || t('optimalDesc')),
      frequency: isRtl ? 'حصتان أسبوعيا' : locale === 'fr' ? '2 séances / semaine' : '2 sessions / week',
      features: [
        pricingPlan2Feat1 || (isRtl ? 'دروس فردية (1:1) بالكامل' : locale === 'fr' ? 'Cours privés 1-à-1' : 'Strictly 1-on-1 lessons'),
        pricingPlan2Feat2 || (isRtl ? 'شيوخ وعلماء الأزهر' : locale === 'fr' ? 'Diplômés d\'Al-Azhar' : 'Al-Azhar certified scholars'),
        pricingPlan2Feat3 || (isRtl ? 'تقارير دورية للتقدم' : locale === 'fr' ? 'Rapports de progression' : 'Regular progress logs'),
        pricingPlan2Feat4 || (isRtl ? 'مرونة تعديل المواعيد' : locale === 'fr' ? 'Horaires flexibles' : 'Flexible scheduling'),
      ].filter(Boolean),
      featured: true,
    },
    {
      id: 'intensive' as const,
      name: pricingPlan3Name || t('intensiveName'),
      desc: compactDesc(pricingPlan3Desc || t('intensiveDesc')),
      frequency: isRtl ? '3 حصص أسبوعيا' : locale === 'fr' ? '3 séances / semaine' : '3 sessions / week',
      features: [
        pricingPlan3Feat1 || (isRtl ? 'إعداد للإجازة بالسند' : locale === 'fr' ? 'Préparation Ijazah' : 'Connected Isnad track'),
        pricingPlan3Feat2 || (isRtl ? 'تسميع ومتابعة مكثفة' : locale === 'fr' ? 'Suivi quotidien intensif' : 'Intensive recitation care'),
        pricingPlan3Feat3 || (isRtl ? 'اختبارات علمية دورية' : locale === 'fr' ? 'Examens périodiques' : 'Periodic evaluations'),
        pricingPlan3Feat4 || (isRtl ? 'أولوية تنسيق المواعيد' : locale === 'fr' ? 'Priorité horaire' : 'Priority scheduling'),
      ].filter(Boolean),
      featured: false,
    },
  ];

  const getPackagePrice = (pkgId: 'starter' | 'optimal' | 'intensive') => {
    const sessionsPerMonth = pkgId === 'starter' ? 4 : pkgId === 'optimal' ? 8 : 12;

    let priceSetting: string | undefined;
    if (pkgId === 'starter') {
      priceSetting = classDuration === '30' ? pricingPlan1Price30 : classDuration === '45' ? pricingPlan1Price45 : pricingPlan1Price60;
    } else if (pkgId === 'optimal') {
      priceSetting = classDuration === '30' ? pricingPlan2Price30 : classDuration === '45' ? pricingPlan2Price45 : pricingPlan2Price60;
    } else {
      priceSetting = classDuration === '30' ? pricingPlan3Price30 : classDuration === '45' ? pricingPlan3Price45 : pricingPlan3Price60;
    }

    const staticMonthly = prices[classDuration][pkgId].monthly;
    const baseMonthlyPrice = priceSetting ? parseFloat(priceSetting.replace(/[^0-9.]/g, '')) : staticMonthly;
    const isNumeric = !isNaN(baseMonthlyPrice) && baseMonthlyPrice > 0;

    const finalMonthlyPrice = isNumeric ? baseMonthlyPrice : staticMonthly;
    const finalQuarterlyPrice = finalMonthlyPrice * 3 * 0.9;

    if (billingCycle === 'monthly') {
      const rate = (finalMonthlyPrice / sessionsPerMonth).toFixed(2);
      return {
        amount: `$${finalMonthlyPrice.toFixed(0)}`,
        perSession: `$${rate}/${l.perSessionUnit}`,
        savings: null,
      };
    }
    const rate = (finalQuarterlyPrice / (sessionsPerMonth * 3)).toFixed(2);
    const perMonthEquiv = (finalQuarterlyPrice / 3).toFixed(0);
    const originalQuarterly = finalMonthlyPrice * 3;
    const savings = originalQuarterly - finalQuarterlyPrice;
    return {
      amount: `$${finalQuarterlyPrice.toFixed(0)}`,
      perSession: `$${rate}/${l.perSessionUnit}`,
      savings: `${l.equivalent} $${perMonthEquiv}/${l.perMonth} (${l.save} $${savings.toFixed(0)})`,
    };
  };

  return (
    <section className="bg-ivory py-16 lg:py-20 border-b border-gold-muted/15 relative z-10">
      <div className="pf-wrap">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span
            className={`inline-block pf-type-micro uppercase tracking-widest text-[#7A5C12] font-bold mb-3 ${
              isRtl ? 'font-cairo' : 'font-dm'
            }`}
          >
            {titleOverride || t('title')}
          </span>
          <h2
            className={`pf-type-h2 text-midnight font-bold max-w-2xl mx-auto mb-4 ${
              isRtl ? 'font-amiri' : 'font-cormorant'
            }`}
          >
            {subtitleOverride && subtitleOverride.trim().length <= 42
              ? subtitleOverride.trim()
              : isRtl
                ? 'خطط مرنة وقيمة علمية'
                : 'Honest Pricing, Clear Value'}
          </h2>
          <p
            className={`pf-type-body pf-measure mx-auto text-[#3A332A] font-normal ${
              isRtl ? 'font-noto' : 'font-lora'
            }`}
          >
            {t('subtitle')}
          </p>
        </div>

        {/* Dynamic Switchers */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12 relative z-20">
          {/* Duration Switcher */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className={`pf-type-micro uppercase tracking-wider text-[#4A4035] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {l.durationLabel}
            </span>
            <div className="bg-[#FDFAF3] border border-gold-muted/25 p-1 rounded-full flex flex-wrap justify-center gap-1 shadow-sm">
              {([
                { value: '30', label: isRtl ? '30 دقيقة' : '30 Mins' },
                { value: '45', label: isRtl ? '45 دقيقة' : '45 Mins' },
                { value: '60', label: isRtl ? '60 دقيقة' : '60 Mins' },
              ] as const).map((dur) => (
                <button
                  key={dur.value}
                  type="button"
                  onClick={() => setClassDuration(dur.value)}
                  className={`pf-control rounded-full transition-all duration-300 cursor-pointer ${
                    classDuration === dur.value
                      ? 'btn-gold shadow-sm font-bold'
                      : 'bg-transparent text-[#091521] hover:text-[#7A5C12]'
                  } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                >
                  {dur.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vertical Divider on Desktop */}
          <div className="hidden md:block w-[1px] h-12 bg-gold-muted/20 self-end mb-1" aria-hidden="true" />

          {/* Billing Cycle Switcher */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className={`pf-type-micro uppercase tracking-wider text-[#4A4035] font-bold ${isRtl ? 'font-cairo' : 'font-dm'}`}>
              {l.billingCycleLabel}
            </span>
            <div className="bg-[#FDFAF3] border border-gold-muted/25 p-1 rounded-full flex flex-wrap justify-center gap-1 shadow-sm">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`pf-control rounded-full transition-all duration-300 cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'btn-gold shadow-sm font-bold'
                    : 'bg-transparent text-[#091521] hover:text-[#7A5C12]'
                } ${isRtl ? 'font-cairo' : 'font-dm'}`}
              >
                {l.monthlyLabel}
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('quarterly')}
                className={`pf-control rounded-full transition-all duration-300 cursor-pointer ${
                  billingCycle === 'quarterly'
                    ? 'btn-gold shadow-sm font-bold'
                    : 'bg-transparent text-[#091521] hover:text-[#7A5C12]'
                } ${isRtl ? 'font-cairo' : 'font-dm'}`}
              >
                <span>{l.quarterlyLabel}</span>
                <span className="bg-[#065F46] text-[#FFFFFF] text-[11px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                  -10%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid — preserved 3-column luxury architecture with staggered motion */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {packages.map((pkg, idx) => {
            const pricing = getPackagePrice(pkg.id);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`rounded-[1.75rem] p-5 lg:p-6 border flex flex-col justify-between relative overflow-hidden transition-all duration-500 group text-start ${
                  pkg.featured
                    ? 'bg-[#091521] border-gold-hi/40 shadow-2xl text-parchment lg:-translate-y-2 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(34,49,75,0.45)]'
                    : 'bg-white border-gold-muted/20 text-midnight hover:border-gold hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(139,115,85,0.12)]'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#162742] via-[#122038] to-[#091521] pointer-events-none" aria-hidden="true" />
                )}
                {/* Decorative top-accent gold line */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-[3.5px] z-20 ${
                    pkg.featured
                      ? 'bg-gradient-to-r from-gold via-gold-hi to-gold'
                      : 'bg-gradient-to-r from-gold-muted/20 via-gold-hi to-gold-muted/20 opacity-80 group-hover:opacity-100 transition-opacity duration-300'
                  }`}
                />

                {pkg.featured && (
                  <div className="absolute top-0 right-0 bg-[#D4A843] text-[#091521] pf-type-micro uppercase tracking-wider font-bold py-1 px-4 rounded-bl-xl z-20">
                    {isRtl ? 'موصى به' : locale === 'fr' ? 'Recommandé' : 'Recommended'}
                  </div>
                )}

                {/* Logo watermark background overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute right-6 bottom-6 w-24 h-24 bg-[url('/logo-new.webp')] bg-contain bg-no-repeat transition-all duration-700 pointer-events-none z-0 ${
                    pkg.featured
                      ? 'opacity-[0.04] group-hover:opacity-[0.09] filter invert brightness-200'
                      : 'opacity-[0.05] group-hover:opacity-[0.1]'
                  }`}
                />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    {/* Plan Name */}
                    <h3
                      className={`pf-type-h3 font-bold mb-4 ${
                        pkg.featured ? 'text-[#D4A843]' : 'text-[#7A5C12]'
                      } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                    >
                      {pkg.name}
                    </h3>

                    {/* Price Display */}
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className={`pf-type-h1 font-bold font-cormorant ${pkg.featured ? 'text-parchment' : 'text-midnight'}`}>
                        {pricing.amount}
                      </span>
                      <span className={`pf-type-caption ${pkg.featured ? 'text-parchment' : 'text-[#4A4035]'} ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                        / {billingCycle === 'monthly' ? l.perMonth : l.cycle}
                      </span>
                    </div>

                    {/* Savings Label */}
                    <div className="min-h-6 mb-4">
                      {pricing.savings && (
                        <span
                          className={`inline-block pf-type-micro px-3 py-1 rounded-full font-semibold ${
                            pkg.featured
                              ? 'bg-[#065F46] text-[#FFFFFF]'
                              : 'bg-[#ECFDF5] text-[#065F46] border border-[#065F46]/25'
                          } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                        >
                          {pricing.savings}
                        </span>
                      )}
                    </div>

                    {/* Session Description */}
                    <div className={`pf-type-caption mb-4 pb-3.5 border-b border-gold-muted/20 ${pkg.featured ? 'text-parchment' : 'text-[#3A332A]'} ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      <p className="font-bold mb-1">
                        {pkg.frequency} • {classDuration} {isRtl ? 'دقيقة' : locale === 'fr' ? 'min' : 'mins'}
                      </p>
                      <p className={pkg.featured ? 'text-[#D4A843]' : 'text-[#4A4035]'}>
                        {pricing.perSession}
                      </p>
                    </div>

                    <p className={`pf-type-caption mb-4 ${pkg.featured ? 'text-parchment/90' : 'text-[#3A332A]'} ${isRtl ? 'font-noto' : 'font-lora'}`}>
                      {pkg.desc}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2.5 mb-6">
                      {pkg.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5 pf-type-caption">
                          <Check size={15} className={`shrink-0 mt-0.5 ${pkg.featured ? 'text-[#D4A843]' : 'text-[#7A5C12]'}`} aria-hidden="true" />
                          <span className={pkg.featured ? 'text-parchment/95' : 'text-[#1C1C1E]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={localePath(locale, '/book')}
                    className={`w-full pf-control whitespace-nowrap rounded-full font-bold transition-all duration-300 z-20 relative hover:scale-[1.02] active:scale-[0.98] ${
                      pkg.featured
                        ? 'btn-gold shadow-md'
                        : 'border border-[#7A5C12] bg-white text-[#7A5C12] hover:bg-[#091521] hover:text-parchment hover:border-[#091521] shadow-sm'
                    } ${isRtl ? 'font-cairo' : 'font-dm'}`}
                  >
                    {t('bookTrialBtn')}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Protection Policies section */}
        <div className="border-t border-gold-muted/20 pt-12 grid grid-cols-1 min-[90rem]:grid-cols-3 gap-8 text-start">
          {/* Policy 1 */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Calendar className="text-[#7A5C12] w-6 h-6 shrink-0" aria-hidden="true" />
              <h3 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {t('pausingPolicy')}
              </h3>
            </div>
            <p className={`pf-type-body pf-measure text-[#3A332A] font-normal ${isRtl ? 'font-noto' : 'font-lora'}`}>
              {t('pausingPolicyDesc')}
            </p>
          </div>

          {/* Policy 2 */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <RotateCcw className="text-[#7A5C12] w-6 h-6 shrink-0" aria-hidden="true" />
              <h3 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {t('makeupPolicy')}
              </h3>
            </div>
            <p className={`pf-type-body pf-measure text-[#3A332A] font-normal ${isRtl ? 'font-noto' : 'font-lora'}`}>
              {t('makeupPolicyDesc')}
            </p>
          </div>

          {/* Policy 3 */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-[#7A5C12] w-6 h-6 shrink-0" aria-hidden="true" />
              <h3 className={`pf-type-h3 font-bold text-midnight ${isRtl ? 'font-cairo' : 'font-dm'}`}>
                {trialRefundPolicyTitleOverride || t('trialRefundPolicy')}
              </h3>
            </div>
            <p className={`pf-type-body pf-measure text-[#3A332A] font-normal ${isRtl ? 'font-noto' : 'font-lora'}`}>
              {trialRefundPolicyDescOverride || t('trialRefundPolicyDesc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
