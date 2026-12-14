'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { isDeferredGoogleTagRoute } from '@/lib/google-tag-route';

export default function GoogleTagRoute() {
  const pathname = usePathname();
  useEffect(() => {
    // The public layout persists across client-side navigation.
    const ensureEager = () => {
      if (!isDeferredGoogleTagRoute(window.location.pathname, window.location.search)) {
        (window as Window & { __tebyanLoadGoogleTag?: () => void }).__tebyanLoadGoogleTag?.();
      }
    };
    ensureEager();
    window.addEventListener('popstate', ensureEager);
    return () => window.removeEventListener('popstate', ensureEager);
  }, [pathname]);
  return null;
}
