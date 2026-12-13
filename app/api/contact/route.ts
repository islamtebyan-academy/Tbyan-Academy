import { SUPPORT_EMAIL } from '@/lib/seo';
import { Resend } from 'resend';
import { z } from 'zod';
import { readFormRequest } from '@/lib/form-request';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(180),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(160).regex(/^[^\r\n]+$/),
  message: z.string().trim().min(10).max(4000),
});

export async function POST(request: Request) {
  const input = await readFormRequest(request, 'contact');
  if (input instanceof Response) return input;
  const parsed = contactSchema.safeParse(input.body);
  if (!parsed.success) return Response.json({ success: false }, { status: 400 });
  const unavailable = () => Response.json({ success: false }, { status: 503 });
  if (!process.env.RESEND_API_KEY) return unavailable();

  const { name, email, subject, message } = parsed.data;
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM || 'Islam Tebyan Academy <alerts@islamtebyan.com>',
      to: SUPPORT_EMAIL,
      replyTo: email,
      subject: '[Contact Form] ' + subject,
      text: `From ${name} <${email}>\n\n${message}`,
    });
    if (error) return unavailable();
  } catch {
    return unavailable();
  }
  const confirmation = await resend.emails.send({
    from: process.env.RESEND_FROM || 'Islam Tebyan Academy <alerts@islamtebyan.com>',
    replyTo: SUPPORT_EMAIL,
    to: email,
    subject: 'We have received your message — Islam Tebyan Academy',
    text: 'Assalamu Alaikum,\nWe have received your inquiry. Our team will review your message and get back to you within 12 hours.',
  }).catch(() => null);
  if (!confirmation || confirmation.error) console.warn('Contact confirmation unavailable');
  return Response.json({ success: true });
}
