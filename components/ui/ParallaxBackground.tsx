'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { observeMotion } from './visibleMotion';

interface ParallaxBackgroundProps {
  src: string;
  className?: string;
}

export default function ParallaxBackground({ src, className = '' }: ParallaxBackgroundProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(min-width: 768px)').matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.min(150, Math.max(0, window.scrollY * 0.15));
      el.style.transform = `translate3d(0, ${y}px, 0) scale(1.1)`;
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const stop = () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const unobserve = observeMotion(el.parentElement ?? el, (active) => {
      if (!active) return stop();
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
    });
    return () => {
      stop();
      unobserve();
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none z-0 md:scale-110 will-change-transform ${className}`}
    >
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        role="presentation"
        width={1920}
        height={1080}
        preload
        fetchPriority="high"
        sizes="(max-width: 768px) 640px, 100vw"
        quality={60}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}
