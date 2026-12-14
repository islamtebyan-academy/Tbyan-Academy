'use client';

import dynamic from 'next/dynamic';
import type { Tuition } from '@/lib/pricing';

export function BookPageFallback() {
  return <div aria-busy="true" className="min-h-[65vh]" />;
}

const BookPageClient = dynamic(() => import('./BookPageClient'), {
  loading: BookPageFallback,
});

export default function BookPageLoader({ tuition }: { tuition: Tuition }) {
  return <BookPageClient tuition={tuition} />;
}
