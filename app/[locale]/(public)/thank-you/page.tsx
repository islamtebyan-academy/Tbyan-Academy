import React from 'react';
import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import ThankYouClient from '@/components/sections/ThankYouClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === 'ar'
        ? 'تم استلام طلبك — أكاديمية إسلام تبيان'
        : locale === 'fr'
          ? 'Merci — Académie Islam Tebyan'
          : 'Thank You — Islam Tebyan Academy',
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ThankYouPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ThankYouClient />;
}
