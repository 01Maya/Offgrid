'use client';
import { useRef } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { clamp } from '@/lib/utils';

const TEXT =
  'We make luggage for people who book the flight first and the hotel later. A shell that shrugs off the baggage belt. Wheels that stay quiet on cobblestone. Nothing glows, nothing beeps. Just a bag that carries everything you need and nothing you don’t.';
const WORDS = TEXT.split(' ');

export default function Manifesto() {
  const p = useRef<HTMLParagraphElement>(null);

  useFrame(({ vh }) => {
    const el = p.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const progress = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.15), 0, 1);
    el.querySelectorAll<HTMLElement>('span').forEach((s, i) => {
      s.dataset.on = i / WORDS.length < progress * 1.04 ? '1' : '0';
    });
  });

  return (
    <section data-theme="light" className="bg-sand px-[var(--pad)] py-[clamp(6rem,20vh,14rem)]">
      <p
        ref={p}
        className="max-w-[17em] font-display text-[length:clamp(2rem,5.8vw,5.8rem)] leading-none font-bold tracking-[-.02em] text-forest [font-stretch:85%]"
      >
        {WORDS.map((w, i) => (
          <span key={i} className="opacity-15 transition-opacity duration-300 data-[on=1]:opacity-100">
            {w}{' '}
          </span>
        ))}
      </p>
    </section>
  );
}
