import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

// Only memoize within the current server render. Actions must verify their own caller.
export const getAdminSession = cache(async () => {
  const db = await createClient();
  const { data: { user }, error } = await db.auth.getUser();
  if (error || !user) return null;

  const { data: profile, error: profileError } = await db.from('admin_profiles')
    .select('id,name,role,active')
    .eq('id', user.id)
    .single();
  if (profileError || !profile?.active || !['super_admin', 'editor'].includes(profile.role)) return null;
  return { db, profile, isSuperAdmin: profile.role === 'super_admin' };
});

export async function requireAdmin(locale: string) {
  const session = await getAdminSession();
  if (!session) redirect(`/${locale}/portal/login?error=inactive`);
  return session;
}
