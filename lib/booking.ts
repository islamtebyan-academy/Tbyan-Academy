import { createHash, randomUUID } from 'node:crypto';
import { z } from 'zod';

const contact = {
  whatsapp: z.string().trim().max(40).nullish(),
  country: z.string().trim().max(100).nullish(),
};
const teacher = z.enum(['any', 'male', 'female']);
const timezone = z.string().trim().min(1).max(100).refine(zone => {
  try { new Intl.DateTimeFormat('en', { timeZone: zone }); return true; } catch { return false; }
});
const direct = z.object({
  timezone: timezone.optional(),
  ...contact,
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(254),
  age: z.coerce.number().int().min(1).max(120),
  gender: z.enum(['male', 'female']).optional(),
  preferredTeacher: teacher.default('any'),
  course: z.enum(['quran', 'arabic', 'fiqh', 'aqidah', 'logic', 'literature', 'kids', 'islamic']),
  message: z.string().trim().max(2000).optional(),
});

const wizard = z.object({
  ...contact,
  program: z.enum(['quran', 'arabic', 'islamic']),
  frequency: z.enum(['1x', '2x', '3x']),
  duration: z.enum(['30min', '45min', '60min']),
  timezone,
  preferredTime: z.enum(['flexible','morning','afternoon','evening']).optional(),
  genderPreference: teacher,
  studentName: z.string().trim().min(2).max(180),
  studentEmail: z.string().trim().email().max(254),
  studentAge: z.enum(['child', 'teen', 'adult']),
  studentGoals: z.string().trim().min(10).max(2200),
  billingCycle: z.enum(['monthly', 'quarterly']).nullish(),
  offer: z.literal('first-month-50').optional(),
  planId: z.enum(['starter', 'optimal', 'intensive']).nullish(),
  courseId: z.string().max(120).nullish(),
  courseTitle: z.string().max(250).nullish(),
});

export function parseBooking(body: unknown) {
  if (body && typeof body === 'object' && 'firstName' in body) {
    const form = direct.parse(body);
    const program = form.course === 'arabic' ? 'arabic' :
      ['quran', 'kids'].includes(form.course) ? 'quran' : 'islamic';
    return wizard.parse({
      program, frequency: '2x', duration: '45min', timezone: form.timezone || 'UTC',
      genderPreference: form.preferredTeacher, studentName: `${form.firstName} ${form.lastName}`,
      studentEmail: form.email, studentAge: form.age < 13 ? 'child' : form.age < 18 ? 'teen' : 'adult',
      studentGoals: `[Course: ${form.course}] [Gender: ${form.gender ?? '—'}] ${form.message ?? ''}`.trim(),
      whatsapp: form.whatsapp, country: form.country,
    });
  }
  return wizard.parse(body);
}

export function studentRecord(data: ReturnType<typeof parseBooking>, key: string | null, quotedPrice?: string) {
  // students_subscription_plan_check uses "standard" for the public Optimal tier.
  // The short form supplies scheduling defaults, but the applicant chose no plan.
  const plan = !data.billingCycle && !data.planId ? 'none'
    : data.frequency === '1x' ? 'starter' : data.frequency === '3x' ? 'intensive' : 'standard';
  const preference = data.preferredTime ? '[Preferred time: ' + data.preferredTime + ']\n' : '';
  const billing = data.billingCycle
    ? `[Billing: ${data.billingCycle}${quotedPrice ? ' ' + quotedPrice : ''}]\n` : '';
  const course = data.courseTitle ? `[Course: ${data.courseTitle}${data.courseId ? ' (' + data.courseId + ')' : ''}] ` : '';
  const record = {
    full_name: data.studentName, email: data.studentEmail, phone: data.whatsapp || null,
    country: data.country || null, program: data.program, frequency: data.frequency,
    duration: data.duration, timezone: data.timezone, gender_preference: data.genderPreference,
    age_group: data.studentAge, goals: preference + course + data.studentGoals, status: 'pending',
    subscription_plan: plan,
    subscription_status: 'pending',
  };
  // Bind retries to the submitted values. A client cannot choose a student's primary key.
  const stored = { ...record, goals: billing + record.goals };
  if (!key) return { ...stored, id: randomUUID() };
  // A retry is the same application even if an admin changed tuition since the first request.
  const identity = { ...record, billingCycle: data.billingCycle ?? null, ...(data.offer ? { offer: data.offer } : {}) };
  const hash = createHash('sha256').update(z.uuid().parse(key)).update(JSON.stringify(identity)).digest('hex');
  const id = `${hash.slice(0, 8)}-${hash.slice(8, 12)}-8${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
  return { ...stored, id };
}
