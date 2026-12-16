'use client';
import { useEffect } from 'react';

let locks = 0;

/** Locks page scroll while `on` is true. Safe to use from several components at once. */
export function useScrollLock(on: boolean) {
  useEffect(() => {
    if (!on) return;
    locks++;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      locks = Math.max(0, locks - 1);
      if (locks === 0) document.documentElement.style.overflow = '';
    };
  }, [on]);
}
