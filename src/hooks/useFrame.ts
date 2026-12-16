'use client';
import { useCallback, useEffect, useRef } from 'react';

export type Frame = { y: number; vw: number; vh: number };

/** Runs `cb` once per animation frame after scroll, resize, load or font-ready. Returns a stable `request()` to trigger it manually. */
export function useFrame(cb: (f: Frame) => void) {
  const fn = useRef(cb);
  const req = useRef<() => void>(() => {});

  useEffect(() => {
    fn.current = cb;
  });

  useEffect(() => {
    let pending = false;
    const run = () => {
      pending = false;
      fn.current({ y: window.scrollY, vw: window.innerWidth, vh: window.innerHeight });
    };
    const r = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(run);
      }
    };
    req.current = r;
    r();
    window.addEventListener('scroll', r, { passive: true });
    window.addEventListener('resize', r);
    window.addEventListener('load', r);
    document.fonts?.ready.then(r);
    return () => {
      window.removeEventListener('scroll', r);
      window.removeEventListener('resize', r);
      window.removeEventListener('load', r);
    };
  }, []);

  return useCallback(() => req.current(), []);
}
