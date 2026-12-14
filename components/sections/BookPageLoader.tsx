'use client';

import dynamic from 'next/dynamic';
import type { Tuition } from '@/lib/pricing';

export function BookPageFallback() {
  return <section aria-busy="true" aria-label="Loading booking form" className="bg-[#FDFAF3] min-h-screen pt-20 sm:pt-24 lg:pt-28 pb-8" />;
}

const BookPageClient = dynamic(() => import('./BookPageClient'), {
  loading: BookPageFallback,
});

export default function BookPageLoader({ tuition }: { tuition: Tuition }) {
  return <BookPageClient tuition={tuition} />;
}
