'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw } from 'lucide-react';
import { translate } from '@/lib/portal';

export default function RefreshOverview({ locale }: { locale: string }) {
  const [busy, start] = useTransition();
  const router = useRouter();
  const t = translate(locale);
  return (
    <button type="button" className="portal-button" disabled={busy}
      onClick={() => {
        window.dispatchEvent(new Event('portal:refresh'));
        start(() => router.refresh());
      }}>
      <RefreshCw size={16} className={busy ? 'animate-spin' : ''}/>
      {busy ? t('جارٍ التحديث…', 'Refreshing…', 'Actualisation…') : t('تحديث', 'Refresh', 'Actualiser')}
    </button>
  );
}
