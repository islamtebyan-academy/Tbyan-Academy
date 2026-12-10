import { localePath } from '@/lib/seo';

export function switchLocaleAndReload(newLocale: string, pathname: string): void {
  if (typeof document !== 'undefined') {
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
  }

  const segments = pathname.split('/');
  const supported = ['en', 'fr', 'ar'];
  const cleanSegments =
    segments.length > 1 && supported.includes(segments[1])
      ? ['/', ...segments.slice(2)]
      : segments;
  const rawSubPath = cleanSegments.join('/').replace(/^\/+/, '/');
  const targetRoute = rawSubPath === '/' ? '' : rawSubPath;
  const nextPath = localePath(newLocale, targetRoute);
  if (typeof window !== 'undefined') {
    const search = window.location.search || '';
    window.location.assign(search ? `${nextPath}${search}` : nextPath);
  }
}
