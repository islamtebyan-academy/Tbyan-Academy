import {
  BRAND_NAME,
  DEFAULT_OG_IMAGE,
  SITE_ORIGIN,
  SOCIAL_PROFILES,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  absoluteUrl,
  localePath,
  normalizeLocale,
} from './seo';

export function serializeJsonLd(node: Record<string, unknown>): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    ...node,
  });
}

export function buildOrganizationNode(locale: string): Record<string, unknown> {
  const loc = normalizeLocale(locale);
  return {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: BRAND_NAME[loc],
    url: SITE_ORIGIN,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo-new.webp'),
    },
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    sameAs: [...SOCIAL_PROFILES],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'admissions',
      email: SUPPORT_EMAIL,
      telephone: SUPPORT_PHONE,
      availableLanguage: ['Arabic', 'English', 'French'],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  route: string;
}

export function buildBreadcrumbNode(
  locale: string,
  items: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.route)),
    })),
  };
}

export interface CourseSchemaInput {
  name: string;
  description: string;
  route: string;
}

export function buildCourseNode(
  locale: string,
  course: CourseSchemaInput
): Record<string, unknown> {
  const loc = normalizeLocale(locale);
  const url = absoluteUrl(localePath(loc, course.route));
  return {
    '@type': 'Course',
    name: course.name,
    description: course.description,
    url,
    provider: {
      '@type': 'Organization',
      name: BRAND_NAME[loc],
      url: SITE_ORIGIN,
      sameAs: SITE_ORIGIN,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'PT45M',
    },
  };
}

export function buildCourseItemListNode(
  locale: string,
  courses: CourseSchemaInput[]
): Record<string, unknown> {
  const loc = normalizeLocale(locale);
  return {
    '@type': 'ItemList',
    itemListElement: courses.map((course, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: buildCourseNode(loc, course),
    })),
  };
}

export interface FaqSchemaItem {
  q: string;
  a: string;
}

export function buildFaqNode(faqs: FaqSchemaItem[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
