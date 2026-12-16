'use client';
import { useEffect, type RefObject } from 'react';

/** Adds the `in` class to every `[data-r]` element inside `root` once it scrolls into view. */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px -5% -8% 0px' },
    );
    el.querySelectorAll('[data-r]').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [root]);
}
