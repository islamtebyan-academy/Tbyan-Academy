import { redirect } from 'next/navigation';
import { localePath, normalizeLocale } from '@/lib/seo';

interface RedirectProps {
  params: Promise<{ locale: string }>;
}

export default async function IslamicRedirectPage({ params }: RedirectProps) {
  const { locale } = await params;
  redirect(localePath(normalizeLocale(locale), '/programs?track=islamic'));
}
