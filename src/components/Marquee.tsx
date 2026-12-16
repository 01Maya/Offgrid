'use client';
import { useRef } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { prefersReducedMotion } from '@/lib/utils';

export default function Marquee() {
  const el = useRef<HTMLDivElement>(null);

  useFrame(({ y }) => {
    const m = el.current;
    if (!m || prefersReducedMotion()) return;
    m.style.transform = `translate3d(${-((y * 0.35) % (m.offsetWidth / 2))}px,0,0)`;
  });

  return (
    <div aria-hidden="true" data-theme="dark" className="overflow-hidden bg-forest py-[2vw] whitespace-nowrap text-bone">
      <div
        ref={el}
        className="inline-block font-display text-[length:clamp(4rem,14vw,14rem)] leading-[.9] font-black tracking-[-.03em] will-change-transform [font-stretch:70%]"
      >
        Leave the grid. Leave the grid. Leave the grid. Leave the grid.
      </div>
    </div>
  );
}
