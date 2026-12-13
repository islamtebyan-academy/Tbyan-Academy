import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { createServerClient } from '@supabase/ssr';

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'fr', 'ar'],

  // Used when no locale matches
  defaultLocale: 'en',

  // Keep default-language public links unprefixed
  localePrefix: 'as-needed'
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
    if (!isPortalRoute && !isAdminRoute) return intlMiddleware(request);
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
