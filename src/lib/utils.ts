export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const money = (v: number) => '$' + v.toLocaleString('en-US');
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
