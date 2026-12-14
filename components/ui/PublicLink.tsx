'use client';

import { useEffect, useState, type ComponentProps } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

// Wait for navigation intent before Next fetches a route. Preserve explicit
// overrides (in particular, campaign-specific booking URLs never prefetch).
function IntentLink({
  href, prefetch, onMouseEnter, onFocus, ...props
}: ComponentProps<typeof Link>) {
  const [intent, setIntent] = useState<typeof href>();
  return (
    <Link
      {...props}
      href={href}
      prefetch={prefetch ?? (intent === href ? null : false)}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        if (prefetch == null) setIntent(href);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (prefetch == null) setIntent(href);
      }}
    />
  );
}

function BookingCampaignLink(props: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const [campaignHref, setCampaignHref] = useState(props.href);
  useEffect(() => {
    const url = new URL(props.href, window.location.origin);
    const landingSearch = (window as Window & { __tebyanLandingSearch?: string }).__tebyanLandingSearch || '';
    for (const search of [window.location.search, landingSearch]) {
      const query = new URLSearchParams(search);
      for (const [key, value] of query) {
        if (/^(utm_.+|gclid|gbraid|wbraid|gad_source|gad_campaignid|dclid|fbclid|msclkid|_gl)$/i.test(key) && !url.searchParams.has(key)) {
          url.searchParams.append(key, value);
        }
      }
    }
    setCampaignHref(url.pathname + url.search + url.hash);
  }, [props.href, pathname]);
  return <IntentLink {...props} href={campaignHref} prefetch={false} />;
}

export default function PublicLink(props: ComponentProps<typeof Link>) {
  if (typeof props.href === 'string' && /^\/(?:ar\/|fr\/|en\/)?book(?:[?#]|$)/.test(props.href)) {
    return <BookingCampaignLink {...props} href={props.href} />;
  }
  return <IntentLink {...props} />;
}
