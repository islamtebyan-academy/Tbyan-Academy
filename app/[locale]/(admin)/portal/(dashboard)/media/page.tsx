import Image from 'next/image';
import Link from 'next/link';
import { requireAdmin } from '@/lib/admin-session';
import { folders, listMedia } from '@/lib/portal-media';
import { translate } from '@/lib/portal';
import { deleteMedia } from '@/app/actions/media';
import MediaUploadForm, { CopyLink } from '@/components/admin/MediaUploadForm';
import DeleteConfirmButton from '@/components/admin/DeleteConfirmButton';

export default async function MediaPage({ params, searchParams }: {
  params: Promise<{ locale: string }>; searchParams: Promise<{ folder?: string }>;
}) {
  const { locale } = await params;
  const { db } = await requireAdmin(locale);
  const filters = await searchParams;
  const folder = folders.find(item => item === filters.folder);
  const { failed, files } = await listMedia(db, folder);
  const t = translate(locale);
  const names = {
    all: t('الكل', 'All', 'Tout'), uploads: t('المرفوعات', 'Uploads', 'Envois'),
    courses: t('المقررات', 'Courses', 'Cours'), articles: t('المقالات', 'Articles', 'Articles'),
  };
  return <div className="portal-stack">
    <header className="portal-heading">
      <div><p className="portal-kicker">{t('إدارة النشر', 'Publishing', 'Publication')}</p>
        <h1>{t('مكتبة الصور', 'Media library', 'Médiathèque')}</h1></div>
    </header>
    <MediaUploadForm locale={locale}/>
    <div className="portal-section-head portal-panel">
      <nav className="admin-tabs" aria-label={t('المجلد', 'Folder', 'Dossier')}>
        {Object.entries(names).map(([key, name]) => <Link key={key} prefetch={false}
          aria-current={(folder || 'all') === key ? 'page' : undefined}
          href={'/' + locale + '/portal/media' + (key === 'all' ? '' : '?folder=' + key)}>{name}</Link>)}
      </nav>
      <p className="portal-sub">{t('أحدث 100 صورة من كل مجلد', 'Latest 100 images per folder', '100 dernières images par dossier')}</p>
    </div>
    {failed && <p role="alert" className="portal-error">{t('تعذّر تحميل بعض الصور. حدّث الصفحة.', 'Some images could not load. Refresh.', 'Chargement incomplet. Actualisez.')}</p>}
    {!failed && !files.length && <p className="portal-empty">{t('لا توجد صور هنا بعد.', 'No images yet.', 'Aucune image.')}</p>}
    <div className="admin-gallery">
      {files.map(file => <article key={file.path} className="portal-panel admin-asset">
        <a href={file.url} target="_blank" rel="noreferrer">
          <Image src={file.url} alt={file.name} width={320} height={160} unoptimized/>
        </a>
        <bdi dir="ltr" className="truncate" title={file.name}>{file.name}</bdi>
        <p className="portal-sub">{names[file.folder]} {file.bytes > 0 && <bdi> · {Math.ceil(file.bytes / 1024)} KB</bdi>}</p>
        <div className="portal-actions">
          <CopyLink locale={locale} url={file.url}/>
          <DeleteConfirmButton name={file.name} locale={locale} remove={deleteMedia.bind(null, file.path, locale)}/>
        </div>
      </article>)}
    </div>
  </div>;
}
