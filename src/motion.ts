import { useEffect, useLayoutEffect, type CSSProperties, type PointerEvent, type RefObject } from 'react';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Props that make an element fade in on scroll. `order` staggers siblings. */
export const reveal = (order = 0) => ({ 'data-reveal': '', style: { '--i': order } as CSSProperties });

/** Shows each [data-reveal] element the first time it enters the viewport. */
export function useReveal() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = document.documentElement;
    root.classList.add('anim');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also show anything already scrolled past, e.g. after jumping to an anchor.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.setAttribute('data-shown', '');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove('anim');
    };
  }, []);
}

/** Calls `update` on mount and at most once per frame while scrolling or resizing. */
export function useScroll(update: () => void) {
  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [update]);
}

/** Sets --p (0 to 1) on the element as it scrolls through the viewport. */
export function setScrollProgress(ref: RefObject<HTMLElement | null>) {
  const el = ref.current;
  if (!el || prefersReducedMotion()) return;
  const { top, height } = el.getBoundingClientRect();
  const p = (window.innerHeight * 0.75 - top) / height;
  el.style.setProperty('--p', String(Math.min(1, Math.max(0, p))));
}

/** Feeds the pointer position to the card's light effect. */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  const { left, top } = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - top}px`);
}
