import { useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../motion';

const DURATION = 1400;

/** Counts up to the number inside `value` ("1200+", "~200"). Text without a number is shown as is. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const digits = value.match(/\d+/)?.[0];
    if (!el || !digits || prefersReducedMotion()) return;

    const target = Number(digits);
    const show = (n: number) => {
      el.textContent = value.replace(digits, String(n));
    };
    let frame = 0;
    show(0);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / DURATION));
        show(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span className="count" ref={ref} aria-hidden="true">{value}</span>
    </>
  );
}
