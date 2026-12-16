'use client';
import { useEffect, useRef, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { h2 } from '@/lib/styles';
import { clamp, prefersReducedMotion } from '@/lib/utils';

const STATS = [
  { to: 2.9, dec: 1, suf: ' kg', text: 'Carry-on weight, with a bonded rib structure for strength.' },
  { to: 360, dec: 0, suf: '°', text: 'Silent spinner wheels that glide over stone, tile and gravel.' },
  { to: 10, dec: 0, suf: ' yr', text: 'Warranty on every shell, with repairs done in our own workshop.' },
];

function Stat({ to, dec, suf, text, i }: (typeof STATS)[number] & { i: number }) {
  const num = useRef<HTMLElement>(null);
  const [v, setV] = useState(0);

  useEffect(() => {
    const el = num.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const quick = prefersReducedMotion();
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = quick ? 1 : clamp((t - t0) / 1600, 0, 1);
          setV(to * (1 - Math.pow(1 - k, 4)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <div data-r="fade" style={{ transitionDelay: `${i * 120}ms` }} className="border-t-[1.5px] border-dune pt-[1.2rem]">
      <b
        ref={num}
        className="block font-display text-[length:clamp(3.5rem,9vw,9rem)] leading-[.9] font-black tracking-[-.04em] text-sand tabular-nums [font-stretch:85%]"
      >
        {v.toFixed(dec)}
        {suf}
      </b>
      <p className="mt-[.8rem] max-w-[26ch] text-[#cfd6cc]">{text}</p>
    </div>
  );
}

export default function Specs() {
  const sec = useRef<HTMLElement>(null);
  useReveal(sec);

  return (
    <section ref={sec} id="specs" data-theme="dark" className="bg-moss px-[var(--pad)] py-[clamp(5rem,14vh,9rem)] text-bone">
      <h2 className={h2}>
        <span data-r="rise">
          Made to be
          <br />
          carried for years.
        </span>
      </h2>
      <div className="mt-[clamp(3rem,8vh,6rem)] grid gap-[var(--pad)] md:grid-cols-3">
        {STATS.map((s, i) => (
          <Stat key={s.suf} {...s} i={i} />
        ))}
      </div>
    </section>
  );
}
