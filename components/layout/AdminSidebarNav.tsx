'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, Users, FileText, Images, ShieldCheck, Newspaper } from 'lucide-react';
import { translate } from '@/lib/portal';

export default function AdminSidebarNav({ locale, isSuperAdmin }: {
  locale: string; isSuperAdmin: boolean; isRtl: boolean;
}) {
  const t = translate(locale);
  const base = '/' + locale + '/portal';
  const pathname = usePathname();
  const items = [
    { text: t('نظرة عامة','Overview','Vue d’ensemble'), path: '', Icon: LayoutDashboard },
    { text: t('الطلاب والاشتراكات','Students & plans','Étudiants et forfaits'), path: '/students', Icon: Users, restricted: true },
    { text: t('المقررات الدراسية','Courses','Cours'), path: '/courses', Icon: BookOpen },
    { text: t('المقالات والأبحاث','Articles & research','Articles et recherches'), path: '/articles', Icon: Newspaper },
    { text: t('محتوى الموقع','Site content','Contenu du site'), path: '/content', Icon: FileText },
    { text: t('مكتبة الصور','Media library','Médiathèque'), path: '/media', Icon: Images },
    { text: isSuperAdmin ? t('إدارة المشرفين','Administrators','Administrateurs') : t('حسابي','My account','Mon compte'), path: '/settings', Icon: ShieldCheck },
  ];
  return (
    <nav className="portal-nav" aria-label={t('الإدارة','Administration','Administration')}>
      {items.filter(item => !item.restricted || isSuperAdmin).map(({ text, path, Icon }) => (
        <Link key={path} href={base + path} prefetch={false} aria-current={pathname === base + path ? 'page' : undefined}>
          <Icon size={19} aria-hidden />{text}
        </Link>
      ))}
    </nav>
  );
}
