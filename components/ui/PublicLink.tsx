'use client';

import { useState, type ComponentProps } from 'react';
import Link from 'next/link';

// Wait for navigation intent before Next fetches a route. Preserve explicit
// overrides (in particular, campaign-specific booking URLs never prefetch).
export default function PublicLink({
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
