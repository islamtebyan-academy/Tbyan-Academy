'use client';

import Image from 'next/image';
import { useActionState, useState } from 'react';
import { useLocale } from 'next-intl';
import { ArrowRight, Eye, EyeOff, Loader2, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { login } from '@/app/actions/auth';
import { translate } from '@/lib/portal';
import './login.css';

export default function LoginPage() {
  const locale = useLocale();
  const t = translate(locale);
  const [state, formAction, isPending] = useActionState(login, null);
  const [visible, setVisible] = useState(false);
  const toggle = visible ? t('إخفاء كلمة المرور','Hide password','Masquer le mot de passe')
    : t('إظهار كلمة المرور','Show password','Afficher le mot de passe');

  return (
    <main className="portal-login">
      <section className="login-sheet" aria-labelledby="signin">
        <header className="login-identity">
          <Image src="/logo-new.webp" alt="" width={72} height={72} loading="eager"/>
          <div>
            <h1>{t('أكاديمية إسلام تبيان','Islam Tebyan Academy','Académie Islam Tebyan')}</h1>
            <p>{t('للعلوم الشرعية والقرآن الكريم','Quran & Islamic Studies','Coran et sciences islamiques')}</p>
          </div>
        </header>
        <div className="login-body">
          <h2 id="signin">{t('تسجيل دخول المشرفين','Administrator sign in','Connexion de l’équipe')}</h2>
          <form action={formAction} aria-busy={isPending}>
            <label htmlFor="email">{t('البريد الإلكتروني','Email address','Adresse e-mail')}</label>
            <div className="login-input">
              <Mail size={19} aria-hidden/>
              <input id="email" name="email" type="email" dir="ltr" autoComplete="username" placeholder="name@example.com" required/>
            </div>
            <label htmlFor="password">{t('كلمة المرور','Password','Mot de passe')}</label>
            <div className="login-input">
              <LockKeyhole size={18} aria-hidden/>
              <input id="password" name="password" dir="ltr" type={visible ? 'text' : 'password'}
                autoComplete="current-password" placeholder="••••••••" required/>
              <button type="button" onClick={() => setVisible(show => !show)} title={toggle} aria-label={toggle}>
                {visible ? <EyeOff size={19}/> : <Eye size={19}/>}
              </button>
            </div>
            <input type="hidden" name="locale" value={locale}/>
            {state?.error && <p role="alert">{t('تعذّر تسجيل الدخول. راجع البريد وكلمة المرور وحاول مجددًا.',
              'Unable to sign in. Check your email and password and try again.',
              'Connexion impossible. Vérifiez votre e-mail et votre mot de passe.')}</p>}
            <button type="submit" className="login-submit" disabled={isPending}>
              {isPending ? <><Loader2 className="animate-spin" size={18}/>{t('جارٍ التحقق…','Signing in…','Connexion…')}</>
                : <>{t('دخول لوحة التحكم','Sign in','Se connecter')}<ArrowRight className="rtl:rotate-180" size={19}/></>}
            </button>
          </form>
          <p className="login-note"><ShieldCheck size={17}/>{t('الدخول مخصّص لفريق الأكاديمية فقط','Access for academy staff only','Accès réservé au personnel')}</p>
        </div>
      </section>
    </main>
  );
}
