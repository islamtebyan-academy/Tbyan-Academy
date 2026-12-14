import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { createServerClient } from '@supabase/ssr';

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'fr', 'ar'],

  // Used when no locale matches
  defaultLocale: 'en',

  // Keep default-language public links unprefixed
  localePrefix: 'as-needed',
  // The public URL is the locale authority; only explicit language switches write a preference.
  localeDetection: false,
  localeCookie: false,
});

// Use a stable locale in portal URLs, including on login redirects and server actions.
const portalMiddleware = createMiddleware({
  locales: ['en', 'fr', 'ar'],
  defaultLocale: 'en',
  localePrefix: 'always',
  alternateLinks: false,
});

export async function middleware(request: NextRequest) {
  try {
    const pathname = request.nextUrl.pathname;

    const isPortalRoute = /^\/(?:ar|en|fr)?\/?portal(?:\/|$)/.test(pathname);
    const isAdminRoute = /^\/(?:ar|en|fr)?\/?admin(?:\/|$)/.test(pathname);
    if (!isPortalRoute && !isAdminRoute) {
      // Preserve old campaign URLs without rendering request-specific catalog HTML.
      const legacy = /^\/(?:(ar|en|fr)\/)?programs\/?$/.exec(pathname);
      const track = request.nextUrl.searchParams.get('track');
      if ((request.method === 'GET' || request.method === 'HEAD') && legacy &&
          track && ['quran', 'islamic', 'arabic', 'kids'].includes(track)) {
        const target = request.nextUrl.clone();
        const prefix = legacy[1] && legacy[1] !== 'en' ? '/' + legacy[1] : '';
        target.pathname = prefix + '/programs/' + track;
        // Keep every query parameter, including the original track and campaign IDs.
        const redirect = NextResponse.redirect(target, 307);
        redirect.headers.set('Cache-Control', 'private, no-store');
        return redirect;
      }
      return intlMiddleware(request);
    }
    let response = portalMiddleware(request);

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: () => request.cookies.getAll(),
          setAll(changes) {
            changes.forEach(({ name, value }) => request.cookies.set(name, value));
            response = portalMiddleware(request);
            changes.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      }
    );
    const { data: { user } } = await supabase.auth.getUser();
    if (!user && !/\/(admin|portal)\/login(?:\/|$)/.test(pathname)) {
      const locale = pathname.match(/^\/(ar|en|fr)\//)?.[1] || 'en';
      const login = request.nextUrl.clone();
      login.pathname = '/' + locale + '/portal/login';
      login.search = '';
      response = NextResponse.redirect(login);
    }
    response.headers.set('Cache-Control', 'private, no-store');
    // Native same-origin form posts need their Origin for Next's Server Action check.
    response.headers.set('Referrer-Policy', 'same-origin');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  } catch {
    return new NextResponse('Service unavailable', { status: 503 });
  }
}

export const config = {
  // Match only internationalized pathnames, excluding api, _next, static assets
  matcher: [
    // Match the home page
    '/',
    // Match all localized paths
    '/(ar|en|fr)/:path*',
    // Match all other paths that aren't static assets or api routes
    '/((?!api|_next/static|_next/image|images|favicon|logo|.*\\..*).*)'
  ]
};
