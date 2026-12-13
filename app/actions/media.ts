'use server';

import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/admin-session';
import { storeImage } from '@/lib/portal-media';

export async function uploadMedia(prevState: unknown, formData: FormData) {
  const session = await getAdminSession();
  if (!session) return { error: 'Unauthorized.' };
  const file = formData.get('mediaFile');
  const locale = String(formData.get('locale') || 'en');
  if (!(file instanceof File)) return { error: 'No file selected.' };
  const result = await storeImage(session.db, file, locale, 'uploads');
  if (result.success) revalidatePath('/' + locale + '/portal/media');
  return result;
}

export async function deleteMedia(filePath: string, locale: string = 'en') {
  const session = await getAdminSession();
  if (!session) return { error: 'Unauthorized.' };
  if (!/^(uploads|courses|articles)\/[\w-][\w.-]*$/.test(filePath)) return { error: 'Unknown file.' };
  const { data, error } = await session.db.storage.from('media').remove([filePath]);
  if (error || !data?.length) return { error: 'Delete failed.' };
  revalidatePath('/' + locale + '/portal/media');
  return { success: true };
}
