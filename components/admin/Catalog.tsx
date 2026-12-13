import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, CalendarDays, Clock3, FileText, GraduationCap, Link2, Pencil, Plus, SquareArrowOutUpRight, Tag } from 'lucide-react';
import { requireAdmin } from '@/lib/admin-session';
import { translate } from '@/lib/portal';
import { deleteCourse } from '@/app/actions/courses';
import { deleteArticle } from '@/app/actions/articles';
import DeleteConfirmButton from './DeleteConfirmButton';

export type CatalogParams = { id?: string; new?: string; tab?: string; page?: string; view?: string };
export type CatalogProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<CatalogParams>;
};

export function catalogUrl(locale: string, kind: 'courses' | 'articles', filters: CatalogParams) {
  const url = new URLSearchParams();
  if (filters.view === 'published' || filters.view === 'hidden') url.set('view', filters.view);
  if (Number(filters.page) > 1 && Number.isSafeInteger(Number(filters.page))) url.set('page', String(Number(filters.page)));
  return '/' + locale + '/portal/' + kind + (url.size ? '?' + url : '');
}

type Text = Record<string, string> | string | null;
type Entry = {
  id: string; title: Text; slug: string; image_url: string | null; status: string;
  short_description?: Text; instructor?: Text; duration?: Text;
  excerpt?: Text; category_key?: string; date?: string; read_time?: number;
};

export default async function Catalog({ locale, kind, filters }: {
  locale: string; kind: 'courses' | 'articles'; filters: CatalogParams;
}) {
  const { db } = await requireAdmin(locale);
  const courses = kind === 'courses';
  const t = translate(locale);
  const title = courses ? t('المقررات الدراسية', 'Courses', 'Cours') : t('المقالات والأبحاث', 'Articles & research', 'Articles et recherches');
  const Icon = courses ? BookOpen : FileText;
  const text = (value?: Text) => typeof value === 'string' ? value : value?.[locale] || value?.en || value?.ar || value?.fr || '';
  const page = Math.min(100000, Math.max(1, Math.trunc(Number(filters.page)) || 1));
  const perPage = 12;
  const view = filters.view === 'published' || filters.view === 'hidden' ? filters.view : 'all';
  const base = catalogUrl(locale, kind, { view, page: String(page) });
  const edit = base + (base.includes('?') ? '&' : '?');
  const fields = courses ? 'id,title,slug,status,image_url,short_description,instructor,duration' :
    'id,title,slug,status,image_url,category_key,excerpt,date,read_time';
  let query = db.from(kind).select(fields, { count: 'exact' });
  if (view === 'published') query = query.eq('status', 'published');
  if (view === 'hidden') query = query.neq('status', 'published');
  const { data, count, error } = await query.order('created_at', { ascending: false }).order('id')
    .range((page - 1) * perPage, page * perPage - 1).overrideTypes<Entry[], { merge: false }>();
  const pages = Math.ceil((count || 0) / perPage);
  const tabs = [
    ['all', t('الكل', 'All', 'Tout')], ['published', t('منشور', 'Published', 'Publié')],
    ['hidden', t('غير منشور', 'Unpublished', 'Non publié')],
  ];

  return (
    <div className="portal-stack">
      <header className="portal-heading">
        <div><p className="portal-kicker">{t('إدارة النشر', 'Publishing', 'Publication')}</p><h1>{title}</h1></div>
        <Link prefetch={false} href={edit + 'new=true'} className="portal-button primary">
          <Plus size={18}/>{courses ? t('إضافة مقرر', 'Add course', 'Ajouter un cours') : t('إضافة مقال', 'Add article', 'Ajouter un article')}
        </Link>
      </header>
      <section className="portal-stack">
        <div className="portal-panel admin-catalog-toolbar">
          <nav className="admin-tabs" aria-label={t('حالة النشر', 'Publication status', 'État de publication')}>
            {tabs.map(([value, name]) => <Link key={value} href={catalogUrl(locale, kind, { view: value })} prefetch={false}
              aria-current={value === view ? 'page' : undefined}>{name}</Link>)}
          </nav>
          {count !== null && <span className="portal-sub"><span>{t('عدد النتائج', 'Results', 'Résultats')}</span> <strong>{count.toLocaleString('en-US')}</strong></span>}
        </div>
        {error ? <p role="alert" className="portal-error">{t('تعذّر تحميل القائمة. أعد تحميل الصفحة.', 'Unable to load the list. Reload the page.', 'Impossible de charger la liste. Actualisez la page.')}</p> :
          !data?.length ? <p className="portal-panel portal-empty">{t('لا توجد عناصر في هذه الصفحة.', 'No items on this page.', 'Aucun élément sur cette page.')}</p> :
          <div className="admin-cards">{data.map(row => {
            const name = text(row.title) || row.slug;
            const published = row.status === 'published';
            const description = text(courses ? row.short_description : row.excerpt);
            const meta = courses ? [
              { icon: GraduationCap, value: text(row.instructor) },
              { icon: Clock3, value: text(row.duration) },
            ] : [
              { icon: Tag, value: row.category_key },
              { icon: CalendarDays, value: row.date },
              { icon: Clock3, value: row.read_time && row.read_time + t(' د قراءة', ' min read', ' min de lecture') },
            ];
            const action = courses ? deleteCourse : deleteArticle;
            return (
              <article className="portal-panel admin-item" key={row.id}>
                <h2><bdi>{name}</bdi></h2>
                <div className="admin-cover">
                  {row.image_url && /^(https:\/\/|\/[^/])/.test(row.image_url)
                    ? <Image src={row.image_url} alt="" fill unoptimized={row.image_url.startsWith('https://')}
                        sizes="(max-width: 720px) 100vw, (max-width: 1023px) 50vw, (max-width: 1330px) 38vw, 30vw"/>
                    : <Icon size={44} aria-hidden/>}
                  <span className="portal-state" data-state={published ? 'active' : 'inactive'}>{tabs[published ? 1 : 2][1]}</span>
                </div>
                <div className="admin-item-info">
                  {description && <p className="line-clamp-3">{description}</p>}
                  <div className="admin-item-meta portal-sub">
                    {meta.map(({ icon: MetaIcon, value }, index) => value ? (
                      <span key={index}><MetaIcon size={17} aria-hidden/><bdi>{value}</bdi></span>
                    ) : null)}
                    <span><Link2 size={17} aria-hidden/><bdi dir="ltr">/{courses ? 'programs' : 'blog'}/{row.slug}</bdi></span>
                  </div>
                </div>
                <div className="portal-actions admin-item-actions">
                  <Link className="portal-button primary" prefetch={false} href={edit + 'id=' + row.id + '&tab=general'}><Pencil size={16}/>{t('تعديل','Edit','Modifier')}</Link>
                  <Link className="portal-button" prefetch={false} href={edit + 'id=' + row.id + '&tab=content'}><FileText size={16}/>{t('المحتوى','Content','Contenu')}</Link>
                  {published && <a className="portal-button" target="_blank" rel="noreferrer" aria-label={t('معاينة ', 'Preview ', 'Aperçu ') + name}
                    href={'/' + locale + (courses ? '/programs/' : '/blog/') + encodeURIComponent(row.slug)}><SquareArrowOutUpRight size={16}/></a>}
                  <DeleteConfirmButton locale={locale} name={name} remove={action.bind(null, row.id, locale)}/>
                </div>
              </article>
            );
          })}</div>}
        {(pages > 1 || page > 1) && <nav className="portal-panel portal-pagination">
          {page > 1 && <Link prefetch={false} className="portal-button" href={catalogUrl(locale, kind, { view, page: String(page - 1) })}>{t('السابق', 'Previous', 'Précédent')}</Link>}
          <bdi>{page} / {pages}</bdi>
          {page < pages && <Link prefetch={false} className="portal-button" href={catalogUrl(locale, kind, { view, page: String(page + 1) })}>{t('التالي', 'Next', 'Suivant')}</Link>}
        </nav>}
      </section>
    </div>
  );
}
