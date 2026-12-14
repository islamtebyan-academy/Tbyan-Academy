export function isDeferredGoogleTagRoute(pathname: string, search: string): boolean {
  const path = pathname.replace(/^\/(?:en|ar|fr)(?=\/|$)/, '').replace(/\/$/, '');
  if (/^\/programs\/(?:islamic-studies-for-beginners|quran-memorization|quran-tajweed)$/.test(path)) return true;
  if (path !== '/programs') return false;
  const track = new URLSearchParams(search).get('track');
  return track === 'quran' || track === 'islamic';
}
