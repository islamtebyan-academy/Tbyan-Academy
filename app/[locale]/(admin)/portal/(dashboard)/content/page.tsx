import { requireAdmin } from '@/lib/admin-session';
import { listMedia } from '@/lib/portal-media';
import { translate } from '@/lib/portal';
import CmsEditor from '@/components/admin/CmsEditor';

export default async function ContentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { db } = await requireAdmin(locale);
  const t = translate(locale);
  const [{ data, error }, media] = await Promise.all([
    db.from('settings').select('key,value'), listMedia(db),
  ]);
  return <div className="space-y-6">
    <header className="portal-heading">
      <div><p className="portal-kicker">{t('إدارة النشر', 'Publishing', 'Publication')}</p>
        <h1>{t('محتوى الموقع', 'Website content', 'Contenu du site')}</h1></div>
    </header>
    {error ? <p role="alert" className="portal-error">{t('تعذّر فتح النسخة الحالية. أعد تحميل الصفحة قبل التحرير.',
      'Cannot load the latest content. Reload before editing.', 'Chargement impossible. Actualisez avant de modifier.')}</p> :
    <>
      <p>{t('اختر الصفحة والقسم، ثم لغة النص. راجع المعاينة قبل الحفظ، فالتعديلات تُنشر على الموقع.',
        'Choose a page, section and language. Review the preview before saving changes to the site.',
        'Choisissez la page, la section et la langue. Vérifiez l’aperçu avant de publier.')}</p>
      {media.failed && <p className="portal-error" role="alert">{t('مكتبة الصور غير مكتملة.', 'Image library incomplete.', 'Médiathèque incomplète.')}</p>}
      <CmsEditor initialSettings={Object.fromEntries(data.map(row => [row.key, row.value]))}
        locale={locale} initialMedia={media.files.map(file => file.url)}/>
    </>}
  </div>;
}
