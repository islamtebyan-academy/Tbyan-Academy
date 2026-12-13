'use client';

import { useRef } from 'react';
import { Menu, X, LogOut, ExternalLink } from 'lucide-react';
import Logo from '@/components/brand/Logo';
import AdminSidebarNav from './AdminSidebarNav';
import { translate } from '@/lib/portal';

export default function AdminMobileNav(props: {
  locale: string; isRtl: boolean; isSuperAdmin: boolean; profileName: string; profileRole: string;
}) {
  const drawer = useRef<HTMLDialogElement>(null);
  const t = translate(props.locale);
  const menu = t('قائمة الإدارة', 'Admin menu', 'Menu de gestion');
  const logout = t('تسجيل الخروج','Sign out','Déconnexion');
  return (
    <header className="portal-mobile">
      <button aria-label={menu} onClick={() => drawer.current?.showModal()}><Menu /></button>
      <Logo light />
      <form action="/api/auth/signout" method="POST"><button aria-label={logout}><LogOut size={20} /></button></form>
      <dialog ref={drawer} aria-label={menu} onClick={event => {
        if (event.target === drawer.current || (event.target as Element).closest('a')) drawer.current?.close();
      }}>
        <div className="portal-drawer">
          <div className="flex items-center justify-between gap-2">
            <Logo light />
            <button aria-label={t('إغلاق','Close','Fermer')} onClick={() => drawer.current?.close()}><X /></button>
          </div>
          <strong className="block truncate my-6">{props.profileName}</strong>
          <AdminSidebarNav {...props} />
          <div className="portal-footer">
            <a href={'/' + props.locale} target="_blank" rel="noreferrer"><ExternalLink size={18}/>{t('زيارة الموقع','Visit website','Voir le site')}</a>
            <form action="/api/auth/signout" method="POST"><button><LogOut size={18}/>{logout}</button></form>
          </div>
        </div>
      </dialog>
    </header>
  );
}
