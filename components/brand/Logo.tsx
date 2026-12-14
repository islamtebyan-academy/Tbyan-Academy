import React from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';

interface LogoProps {
  variant?: 'horizontal' | 'stacked' | 'icon';
  className?: string;
  light?: boolean;
  loading?: 'eager' | 'lazy';
}

export default function Logo({ variant = 'horizontal', className = '', light = false, loading }: LogoProps) {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  if (variant === 'icon') {
    return (
      <div
        className={`relative overflow-hidden rounded-lg border border-[#7A5C12]/25 shadow-sm flex items-center justify-center shrink-0 w-10 h-10 ${className}`}
      >
        <Image
          src="/logo-new.webp"
          alt="Islam Tebyan Academy"
          width={40}
          height={40}
          sizes="40px"
          className="h-10 w-10 object-cover"
        />
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center justify-center text-center gap-2 ${className}`}>
        <Image
          src="/logo-new.webp"
          alt="Islam Tebyan Academy"
          width={64}
          height={64}
          sizes="64px"
          className="h-16 w-16 object-contain rendering-crisp"
        />
        {isRtl ? (
          <div className="flex flex-col items-center justify-center">
            <span
              className={`font-cairo pf-type-body font-bold ${
                light ? 'text-[#F2ECD8]' : 'text-[#091521]'
              } leading-tight`}
            >
              إسلام تبيان
            </span>
            <span
              className={`font-cairo pf-type-caption font-semibold leading-tight ${
                light ? 'text-[#D4A843]' : 'text-[#7A5C12]'
              }`}
            >
              أكاديمية
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <span
              className={`font-dm pf-type-body font-bold ${
                light ? 'text-[#F2ECD8]' : 'text-[#091521]'
              } leading-tight`}
            >
              Islam Tebyan
            </span>
            <span
              className={`font-dm pf-type-caption font-semibold leading-tight ${
                light ? 'text-[#D4A843]' : 'text-[#7A5C12]'
              }`}
            >
              {locale === 'fr' ? 'Académie' : 'Academy'}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src="/logo-new.webp"
        alt="Islam Tebyan Academy"
        width={56}
        height={56}
        sizes="(max-width: 768px) 48px, 56px"
        preload={loading === undefined}
        loading={loading}
        className="h-12 w-12 md:h-14 md:w-14 object-contain rendering-crisp shrink-0 transition-transform duration-300 group-hover:scale-105"
      />
      {isRtl ? (
        <div className="flex flex-col text-start justify-center">
          <span
            className={`font-cairo text-base md:text-lg font-bold transition-colors duration-300 ${
              light ? 'text-[#FDFAF3]' : 'text-[#091521]'
            } leading-tight whitespace-nowrap`}
          >
            إسلام تبيان
          </span>
          <span
            className={`font-cairo text-xs font-semibold tracking-wide transition-colors duration-300 leading-tight ${
              light ? 'text-[#D4A843]' : 'text-[#7A5C12]'
            }`}
          >
            أكاديمية
          </span>
        </div>
      ) : (
        <div className="flex flex-col text-start justify-center">
          <span
            className={`font-cormorant text-lg md:text-xl font-bold tracking-wide transition-colors duration-300 ${
              light ? 'text-[#FDFAF3]' : 'text-[#091521]'
            } leading-tight whitespace-nowrap`}
          >
            Islam Tebyan
          </span>
          <span
            className={`font-dm text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 leading-tight ${
              light ? 'text-[#D4A843]' : 'text-[#7A5C12]'
            }`}
          >
            {locale === 'fr' ? 'Académie' : 'Academy'}
          </span>
        </div>
      )}
    </div>
  );
}
