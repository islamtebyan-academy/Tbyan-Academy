'use client';

import type { ReactNode } from 'react';
import { observeMotion } from './visibleMotion';

export function watchAnimation(node: HTMLElement | null) {
  if (!node) return;
  return observeMotion(node, (active) => {
    node.style.animationPlayState = active ? 'running' : 'paused';
  });
}

// Keep the original element, keyframes and timeline, including on re-entry.
export default function MotionLoop({
  as: Element = 'div', ...props
}: {
  as?: 'div' | 'span';
  className: string;
  children?: ReactNode;
}) {
  return <Element {...props} ref={watchAnimation} style={{ animationPlayState: 'paused' }} />;
}
