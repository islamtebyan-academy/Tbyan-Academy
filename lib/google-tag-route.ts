// One source of truth for the inline first-load script and client navigation.
export const DEFERRED_PROGRAM_PATHS = [
  '/programs/quran',
  '/programs/islamic',
  '/programs/arabic',
  '/programs/islamic-studies-for-beginners',
  '/programs/quran-memorization',
  '/programs/quran-tajweed',
] as const;

export const DEFERRED_PROGRAM_TRACKS = ['quran', 'islamic', 'arabic'] as const;

export function isDeferredGoogleTagRoute(pathname: string, search: string): boolean {
  const path = pathname.replace(/^\/(?:en|ar|fr)(?=\/|$)/, '').replace(/\/$/, '');
  if (DEFERRED_PROGRAM_PATHS.some(candidate => candidate === path)) return true;
  if (path !== '/programs') return false;
  const track = new URLSearchParams(search).get('track');
  return DEFERRED_PROGRAM_TRACKS.some(candidate => candidate === track);
}
