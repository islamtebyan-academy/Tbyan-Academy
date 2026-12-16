import { getTuition } from '@/lib/public-content';
import { calculatePackageDisplay, planFor, toDurationMinutes } from '@/lib/pricing';
import { firstMonthPrice } from '@/lib/campaign-offer';
import { after } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { SUPPORT_EMAIL } from '@/lib/seo';
import { Resend } from 'resend';
import { ZodError } from 'zod';
import { parseBooking, studentRecord } from '@/lib/booking';
import { readFormRequest } from '@/lib/form-request';

async function notify(student: ReturnType<typeof studentRecord>) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('Booking notifications unavailable');
    return;
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const results = await Promise.allSettled([
    resend.emails.send({
      from: process.env.RESEND_FROM || 'Islam Tebyan Academy <alerts@islamtebyan.com>',
      replyTo: SUPPORT_EMAIL,
      to: student.email,
      subject: 'Assessment request received — Islam Tebyan Academy',
      text: `Assalamu Alaikum,\n\nWe received your assessment request.\nProgram: ${student.program}\nFrequency: ${student.frequency}\nDuration: ${student.duration}\n\nAn academic coordinator will contact you within 12 hours to arrange a time. You can reply to this email with any questions.`,
    }, { idempotencyKey: 'student-' + student.id }),
    resend.emails.send({
      from: process.env.RESEND_FROM || 'Islam Tebyan Academy <alerts@islamtebyan.com>',
      to: SUPPORT_EMAIL,
      subject: 'New assessment request — Islam Tebyan Academy',
      text: 'Please review the new request in the secure student dashboard within 12 hours.\nhttps://islamtebyan.com/ar/portal/students?status=pending',
    }, { idempotencyKey: 'admin-' + student.id }),
  ]);
  if (results.some(result => result.status === 'rejected' || result.value.error)) {
    console.warn('Booking saved but a notification failed');
  }
}

export async function POST(request: Request) {
  try {
    const input = await readFormRequest(request, 'booking');
    if (input instanceof Response) return input;
    const data = parseBooking(input.body);
    let quote: string | undefined;
    // Only the full wizard presents a tuition quote. Never accept an amount from the browser.
    if (data.billingCycle) {
      const tuition = await getTuition();
      const { amount, perSession } = calculatePackageDisplay({
        tuition, duration: toDurationMinutes(data.duration), pkgId: planFor(data.frequency),
        billingCycle: data.billingCycle, equivalentLabel: '', perMonthLabel: '', saveLabel: '', perClassUnit: 'class',
      });
      quote = amount + (data.billingCycle === 'quarterly' ? '/quarter' : '/mo') + ' (' + perSession + ')';
      const intro = data.offer === 'first-month-50' ? firstMonthPrice(tuition, toDurationMinutes(data.duration), planFor(data.frequency), data.billingCycle) : null;
      if (intro !== null) quote += '; first-month offer ' + intro + ' for new students, eligibility to be confirmed';
    }
    const record = studentRecord(data, request.headers.get('Idempotency-Key'), quote);
    // Isolate the insert from browser cookies. No client-supplied status, role or ID.
    const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data: saved, error } = await db.from('students').insert(record).select('id')
      .abortSignal(AbortSignal.timeout(8000)).single();
    if (error || saved?.id !== record.id) {
      if (error?.code === '23505') {
        // Only acknowledge a confirmed retry, never an unrelated unique conflict.
        const { data } = await db.from('students').select('id').eq('id', record.id)
          .abortSignal(AbortSignal.timeout(4000)).maybeSingle();
        if (data?.id === record.id) return Response.json({ success: true });
      }
      console.error('Booking persistence failed', error?.code || 'unconfirmed');
      return Response.json({ success: false }, { status: 503 });
    }
    after(() => notify(record).catch(() => console.warn('Booking saved but notification unavailable')));
    return Response.json({ success: true });
  } catch (error) {
    if (error instanceof ZodError) return Response.json({ success: false }, { status: 400 });
    console.error('Booking service unavailable');
    return Response.json({ success: false }, { status: 503 });
  }
}
