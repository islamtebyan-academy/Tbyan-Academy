/**
 * Maps local legacy .png image paths (including CMS settings overrides) to optimized .webp equivalents.
 */
export function resolveOptimizedImage(src?: string | null, fallback = '/images/course_quran.webp'): string {
  const raw = (src || '').trim();
  if (!raw) return fallback;
  if (raw === '/images/course_default.png' || raw === '/images/course_default.webp') {
    return '/images/course_quran.webp';
  }
  if (raw === '/images/article_default.png' || raw === '/images/article_default.webp') {
    return '/images/article_qiraat.webp';
  }
  if (raw.startsWith('/images/') && raw.toLowerCase().endsWith('.png')) {
    return raw.replace(/\.png$/i, '.webp');
  }
  if (raw === '/tajweed-article.png') {
    return '/tajweed-article.webp';
  }
  return raw;
}
