'use client';

import dynamic from 'next/dynamic';

export function BookPageFallback() {
  return <div aria-busy="true" className="min-h-[65vh]" />;
}

const BookPageClient = dynamic(() => import('./BookPageClient'), {
  loading: BookPageFallback,
});

export default function BookPageLoader() {
  return <BookPageClient />;
}
