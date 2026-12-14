// Share one viewport observer across decorative loops, parallax and autoplay.
// Track intersection separately so restoring a tab only resumes visible work.
const listeners = new Map<Element, (active: boolean) => void>();
const visible = new Set<Element>();
let observer: IntersectionObserver | undefined;

function onVisibilityChange() {
  for (const target of visible) listeners.get(target)?.(!document.hidden);
}

export function observeMotion(target: Element, onChange: (active: boolean) => void) {
  if (!listeners.size) {
    document.addEventListener('visibilitychange', onVisibilityChange);
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          const notify = listeners.get(target);
          if (!notify) continue;
          if (isIntersecting) visible.add(target);
          else visible.delete(target);
          notify(isIntersecting && !document.hidden);
        }
      });
    }
  }

  listeners.set(target, onChange);
  if (observer) observer.observe(target);
  else {
    visible.add(target);
    onChange(!document.hidden);
  }

  return () => {
    observer?.unobserve(target);
    visible.delete(target);
    listeners.delete(target);
    if (!listeners.size) {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      observer = undefined;
    }
  };
}
