import Link from 'next/link';
import { requireAdmin } from '@/lib/admin-session';
import { translate } from '@/lib/portal';
import Catalog, { catalogUrl, type CatalogProps } from '@/components/admin/Catalog';
import CourseEditModal from '@/components/admin/CourseEditModal';
import { COURSES_DATABASE, getStaticSlug } from '@/app/[locale]/(public)/programs/data';
export default async function CoursesPage({ params, searchParams }: CatalogProps) {
  const { locale } = await params;
  const filters = await searchParams;
  const { db } = await requireAdmin(locale);
  const isNew = filters.new === 'true' && !filters.id;
  if (!isNew && !filters.id) return <Catalog kind="courses" locale={locale} filters={filters} />;

  const returnUrl = catalogUrl(locale, 'courses', filters);
  const t = translate(locale);
  const data = filters.id ? (await db.from('courses').select('*').eq('id', filters.id).single()).data : null;
  if (!isNew && !data) {
    return <div className="portal-panel portal-empty" role="alert">
      {t('تعذّر فتح العنصر المطلوب.', 'Unable to load this item.', 'Impossible de charger ce contenu.')}
      <Link className="portal-button" href={returnUrl}>{t('رجوع إلى القائمة','Back to list','Retour à la liste')}</Link>
    </div>;
  }
  let selectedCourse = null;
  if (data) {
    const staticSlug = getStaticSlug(data.slug);
    const staticCourseAr = COURSES_DATABASE.ar?.[staticSlug] || COURSES_DATABASE.en?.[staticSlug];
    const staticCourseEn = COURSES_DATABASE.en?.[staticSlug];
    const staticCourseFr = COURSES_DATABASE.fr?.[staticSlug] || COURSES_DATABASE.en?.[staticSlug];

    const dbWhatYouLearnAr = data.what_you_learn?.ar || [];
    const dbWhatYouLearnEn = data.what_you_learn?.en || [];
    const dbWhatYouLearnFr = data.what_you_learn?.fr || [];

    const mergedWhatYouLearn = {
      ar: dbWhatYouLearnAr.length > 0 ? dbWhatYouLearnAr : (staticCourseAr?.whatYouLearn || []),
      en: dbWhatYouLearnEn.length > 0 ? dbWhatYouLearnEn : (staticCourseEn?.whatYouLearn || []),
      fr: dbWhatYouLearnFr.length > 0 ? dbWhatYouLearnFr : (staticCourseFr?.whatYouLearn || [])
    };

    const dbOutcomesAr = data.outcomes?.ar || [];
    const dbOutcomesEn = data.outcomes?.en || [];
    const dbOutcomesFr = data.outcomes?.fr || [];

    const mergedOutcomes = {
      ar: dbOutcomesAr.length > 0 ? dbOutcomesAr : (staticCourseAr?.outcomes || []),
      en: dbOutcomesEn.length > 0 ? dbOutcomesEn : (staticCourseEn?.outcomes || []),
      fr: dbOutcomesFr.length > 0 ? dbOutcomesFr : (staticCourseFr?.outcomes || [])
    };

    const dbStudyPlanAr = data.study_plan?.ar || [];
    const dbStudyPlanEn = data.study_plan?.en || [];
    const dbStudyPlanFr = data.study_plan?.fr || [];

    const mergedStudyPlan = {
      ar: dbStudyPlanAr.length > 0 ? dbStudyPlanAr : (staticCourseAr?.studyPlan || []),
      en: dbStudyPlanEn.length > 0 ? dbStudyPlanEn : (staticCourseEn?.studyPlan || []),
      fr: dbStudyPlanFr.length > 0 ? dbStudyPlanFr : (staticCourseFr?.studyPlan || [])
    };

    selectedCourse = {
      ...data,
      what_you_learn: mergedWhatYouLearn,
      outcomes: mergedOutcomes,
      study_plan: mergedStudyPlan
    };
  }
  return <CourseEditModal
    key={data?.id || 'new'}
    selectedCourse={selectedCourse}
    isNew={isNew}
    locale={locale}
    returnUrl={returnUrl}
    initialTab={filters.tab === 'content' ? 'content' : 'general'}
  />;
}
