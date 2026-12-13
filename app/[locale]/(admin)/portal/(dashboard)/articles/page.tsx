import Link from 'next/link';
import { requireAdmin } from '@/lib/admin-session';
import { translate } from '@/lib/portal';
import Catalog, { catalogUrl, type CatalogProps } from '@/components/admin/Catalog';
import ArticleEditModal from '@/components/admin/ArticleEditModal';

export default async function ArticlesPage({ params, searchParams }: CatalogProps) {
  const { locale } = await params;
  const filters = await searchParams;
  const { db } = await requireAdmin(locale);
  const isNew = filters.new === 'true' && !filters.id;
  if (!isNew && !filters.id) return <Catalog kind="articles" locale={locale} filters={filters} />;

  const returnUrl = catalogUrl(locale, 'articles', filters);
  const t = translate(locale);
  const data = filters.id ? (await db.from('articles').select('*').eq('id', filters.id).single()).data : null;
  if (!isNew && !data) {
    return <div className="portal-panel portal-empty" role="alert">
      {t('تعذّر فتح العنصر المطلوب.', 'Unable to load this item.', 'Impossible de charger ce contenu.')}
      <Link className="portal-button" href={returnUrl}>{t('رجوع إلى القائمة','Back to list','Retour à la liste')}</Link>
    </div>;
  }
  const { data: categories } = await db.from('articles').select('category_key').limit(1000);
  return <ArticleEditModal
    key={data?.id || 'new'}
    selectedArticle={data}
    isNew={isNew}
    locale={locale}
    returnUrl={returnUrl}
    initialTab={filters.tab === 'content' ? 'content' : 'general'}
    existingCategories={Array.from(new Set((categories || []).map(row => row.category_key).filter(Boolean)))}
  />;
}
