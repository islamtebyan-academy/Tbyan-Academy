'use server';

import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-session';
import { labels, pageSize, planName, shortName, type Filters } from '@/lib/portal';

const choices = labels('en');
const allowed = (options: object) => z.string().refine(value => Object.hasOwn(options, value));
const filtersSchema = z.object({
  query: z.string().trim().max(100).refine(value => !/[\p{Cc}*%\\"]/u.test(value)),
  program: allowed(choices.program).or(z.literal('')),
  status: allowed(choices.status).or(z.literal('')),
  plan: allowed(choices.plan).or(z.literal('')),
  window: allowed(choices.window).or(z.literal('')),
  page: z.number().int().min(1).max(100000),
});

export async function listStudents(input: Filters) {
  const session = await getAdminSession();
  const parsed = filtersSchema.safeParse(input);
  if (!session?.isSuperAdmin || !parsed.success) return null;
  const { page, query, program, status, plan, window } = parsed.data;
  let request = session.db.from('students')
    .select('id,full_name,program,status,subscription_plan,subscription_status,subscription_ends_at,created_at', { count: 'exact' });
  if (query) {
    // PostgREST filters use commas and parentheses as operators. Quote each value.
    const literal = query.replaceAll('_', '\\\\_');
    request = request.or(['full_name', 'email', 'phone'].map(field => field + '.ilike."%' + literal + '%"').join(','));
  }
  if (program) request = request.eq('program', program);
  if (status) request = request.eq('status', status);
  if (plan) request = request.or(`subscription_plan.eq.${plan},subscription_plan.like.${plan}\\_*`);
  const now = Date.now();
  if (window === 'recent') request = request.gte('created_at', new Date(now - 86400000).toISOString());
  if (window === 'subscribed') request = request.eq('subscription_status', 'active');
  if (window === 'expiring') {
    request = request.eq('subscription_status', 'active').neq('subscription_plan', 'none')
      .gt('subscription_ends_at', new Date(now).toISOString())
      .lte('subscription_ends_at', new Date(now + 3 * 86400000).toISOString())
      .order('subscription_ends_at');
  }
  const start = (page - 1) * pageSize;
  const ascending = status === 'pending';
  const { data, error, count } = await request.order('created_at', { ascending })
    .order('id', { ascending }).range(start, start + pageSize - 1);
  if (error || !data || count === null) return null;
  return {
    count,
    rows: data.map(row => ({
      id: String(row.id), name: shortName(row.full_name), program: String(row.program),
      status: String(row.status), plan: planName(row.subscription_plan),
      subscription: String(row.subscription_status), ends: row.subscription_ends_at as string | null,
      created: String(row.created_at),
    })),
  };
}

export async function getStudent(id: string) {
  const session = await getAdminSession();
  if (!session?.isSuperAdmin || !z.uuid().safeParse(id).success) return null;
  const { data, error } = await session.db.from('students')
    .select('id,full_name,program,status,email,phone,country,frequency,duration,timezone,gender_preference,age_group,goals,subscription_plan,subscription_status,subscription_starts_at,subscription_ends_at,updated_at')
    .eq('id', id).single();
  return error ? null : data;
}

const version = z.object({ id: z.uuid(), updated_at: z.iso.datetime({offset: true}).nullable() });
const date = z.iso.date().or(z.literal(''));
const changeSchema = version.extend({
  status: allowed(choices.status),
  subscriptionPlan: allowed(choices.plan).or(z.literal('keep')),
  subscriptionStatus: allowed(choices.subscription),
  startsAt: date,
  endsAt: date,
}).refine(v => !v.startsAt || !v.endsAt || v.startsAt <= v.endsAt);

export async function updateStudentSubscription(input: unknown) {
  const session = await getAdminSession();
  if (!session?.isSuperAdmin) return false;
  const parsed = changeSchema.safeParse(input);
  if (!parsed.success) return false;
  const v = parsed.data;
  const operation = session.db.from('students').update({
    status: v.status, subscription_status: v.subscriptionStatus,
    ...(v.subscriptionPlan !== 'keep' && { subscription_plan: v.subscriptionPlan }),
    subscription_starts_at: v.startsAt ? new Date(v.startsAt).toISOString() : null,
    subscription_ends_at: v.endsAt ? new Date(v.endsAt).toISOString() : null,
    updated_at: new Date().toISOString(),
  }).eq('id', v.id);
  const checked = v.updated_at ? operation.eq('updated_at', v.updated_at) : operation.is('updated_at', null);
  const { data, error } = await checked.select('id').single();
  return !error && data?.id === v.id;
}

export async function deleteStudent(input: unknown) {
  const session = await getAdminSession();
  const parsed = version.safeParse(input);
  if (!session?.isSuperAdmin || !parsed.success) return false;
  const { id, updated_at } = parsed.data;
  const operation = session.db.from('students').delete().eq('id', id);
  const checked = updated_at ? operation.eq('updated_at', updated_at) : operation.is('updated_at', null);
  const { data, error } = await checked.select('id').single();
  return !error && data?.id === id;
}
