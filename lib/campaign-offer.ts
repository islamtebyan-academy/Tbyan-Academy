import { formatUsd, type Tuition, type DurationMinutes, type PackageId } from '@/lib/pricing';

export function campaignBookingHref(href: string) {
  const [path, query = ''] = href.split('?');
  const params = new URLSearchParams(query);
  params.set('offer', 'first-month-50');
  return path + '?' + params.toString();
}

export function firstMonthPrice(tuition: Tuition, duration: DurationMinutes, plan: PackageId, billing: 'monthly' | 'quarterly') {
  return billing === 'monthly' && plan !== 'starter' ? formatUsd(Math.round(tuition[duration][plan] * 100 / 2) / 100) : null;
}

export function campaignOfferCopy(locale: string) {
  return {
    en: { headline: '50% off your first month on Optimal & Intensive', trial: 'Book a free trial class', firstMonth: 'First month', newStudents: 'New students only', title: 'Choose your monthly plan', duration: '30-minute private classes', then: 'Then', month: '/month', weekly: 'classes / week', terms: 'For new students on monthly Optimal and Intensive plans. Standard tuition resumes in month two. Not combined with quarterly discounts.', other: '45- and 60-minute classes also available during booking.' },
    ar: { headline: 'خصم 50% على الشهر الأول للباقتين القياسية والمكثفة', trial: 'احجز حصة تجريبية مجانية', firstMonth: 'الشهر الأول', newStudents: 'للطلاب الجدد فقط', title: 'اختر باقتك الشهرية', duration: 'حصص فردية لمدة 30 دقيقة', then: 'ثم', month: '/شهريًا', weekly: 'حصص / أسبوع', terms: 'للطلاب الجدد في الباقتين القياسية والمكثفة بالدفع الشهري. يعود السعر العادي من الشهر الثاني. لا يجمع مع خصم الدفع الربع سنوي.', other: 'تتوفر أيضًا حصص 45 و60 دقيقة عند الحجز.' },
    fr: { headline: '−50 % le premier mois sur Standard et Intensive', trial: 'Réserver un cours d’essai gratuit', firstMonth: 'Premier mois', newStudents: 'Nouveaux élèves uniquement', title: 'Choisissez votre formule mensuelle', duration: 'Cours particuliers de 30 minutes', then: 'Puis', month: '/mois', weekly: 'séances / semaine', terms: 'Pour les nouveaux élèves avec une formule mensuelle Standard ou Intensive. Tarif normal dès le deuxième mois. Non cumulable avec la remise trimestrielle.', other: 'Cours de 45 et 60 minutes également disponibles à la réservation.' },
  }[locale === 'ar' ? 'ar' : locale === 'fr' ? 'fr' : 'en'];
}
