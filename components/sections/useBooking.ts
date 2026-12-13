'use client';

import { findCountryByValue, internationalPhone, validPhone, suggestTimezone } from '@/lib/countries';
import { useRef, useState } from 'react';

export function useBooking(locale: string) {
  const key = useRef<string | undefined>(undefined);
  const [failure, setFailure] = useState('');
  const message = (ar: string, en: string, fr: string) => locale === 'ar' ? ar : locale === 'fr' ? fr : en;

  async function submitBooking(data: { whatsapp?: string; country?: string; timezone?: string }) {
    setFailure('');
    const country = findCountryByValue(data.country || '');
    const whatsapp = country ? internationalPhone(data.whatsapp || '', country) : data.whatsapp || '';
    if (whatsapp && !validPhone(whatsapp)) {
      setFailure(message('راجع رقم واتساب مع مفتاح الدولة.', 'Check your WhatsApp number and country code.', 'Vérifiez le numéro WhatsApp et l’indicatif.'));
      return false;
    }
    key.current ??= globalThis.crypto?.randomUUID?.();
    try {
      const local = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
      const timezone = data.timezone || (country ? suggestTimezone(country, local, local) : local);
      const result = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(key.current && { 'Idempotency-Key': key.current }) },
        body: JSON.stringify({ ...data, timezone, whatsapp: whatsapp || undefined }),
      });
      if (result.ok && (await result.json()).success === true) return true;
      if (result.status === 429) {
        setFailure(message('طلبات كثيرة. انتظر دقيقة ثم أعد المحاولة.', 'Please wait a minute and try again.', 'Veuillez réessayer dans une minute.'));
        return false;
      }
      if (result.status === 400 || result.status === 413) {
        setFailure(message('راجع البيانات وطول النص ثم أعد المحاولة.', 'Check the form fields and text length, then retry.', 'Vérifiez les champs et la longueur du texte puis réessayez.'));
        return false;
      }
    } catch {
      // Keep the same key on retry in case the response was lost after saving.
    }
    setFailure(message('تعذّر تأكيد استلام الطلب. بياناتك ما زالت في النموذج، حاول مرة أخرى.', 'We could not confirm receipt. Your entries are still here. Please retry.', 'Réception non confirmée. Vos réponses sont conservées dans le formulaire. Réessayez.'));
    return false;
  }

  return { failure, submitBooking };
}
