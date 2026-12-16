'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { products } from '@/data/products';
import { useFrame } from '@/hooks/useFrame';
import { useReveal } from '@/hooks/useReveal';
import { h2 } from '@/lib/styles';
import { clamp } from '@/lib/utils';
import ProductCard from './ProductCard';

/** Scroll-driven horizontal gallery. Falls back to a native swipe row when reduced motion is on. */
export default function Collection() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const dist = useRef(0);
  const size = useRef({ w: 0, h: 0 });
  const [reduce, setReduce] = useState(false);

  useReveal(sec);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const request = useFrame(({ vh }) => {
    const s = sec.current;
    const t = track.current;
    if (!s || !t || reduce) return;
    const hp = clamp(-s.getBoundingClientRect().top / Math.max(1, s.offsetHeight - vh), 0, 1);
    t.style.transform = `translate3d(${-hp * dist.current}px,0,0)`;
    if (fill.current) fill.current.style.transform = `scaleX(${hp})`;
    if (hint.current) hint.current.style.opacity = String(1 - clamp(hp * 5, 0, 1));
  });

  const measure = useCallback(() => {
    const s = sec.current;
    const t = track.current;
    if (!s || !t) return;
    size.current = { w: window.innerWidth, h: window.innerHeight };
    if (reduce) {
      s.style.height = '';
      t.style.transform = '';
      return;
    }
    dist.current = Math.max(0, t.scrollWidth - window.innerWidth);
    s.style.height = `${dist.current + window.innerHeight}px`;
    request();
  }, [reduce, request]);

  useEffect(() => {
    measure();
    const onResize = () => {
      const { w, h } = size.current;
      if (window.innerWidth !== w || Math.abs(window.innerHeight - h) > 160) measure();
    };
    window.addEventListener('resize', onResize);
    const onOrient = () => setTimeout(measure, 250);
    window.addEventListener('orientationchange', onOrient);
    window.addEventListener('load', measure);
    document.fonts?.ready.then(measure);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrient);
      window.removeEventListener('load', measure);
    };
  }, [measure]);

  return (
    <section ref={sec} id="collection" data-theme="light" className="relative bg-bone">
      <div className={reduce ? 'py-16' : 'sticky top-0 flex h-svh items-center overflow-hidden pt-16 md:pt-[4.5rem]'}>
        <div
          ref={track}
          className={`flex items-center gap-[1.2rem] px-[var(--pad)] md:items-end md:gap-[clamp(1.5rem,3vw,3.5rem)] ${
            reduce ? 'snap-x snap-mandatory overflow-x-auto' : 'will-change-transform'
          }`}
        >
          <div className="flex-none basis-[min(72vw,320px)] self-center pr-[2vw] md:basis-[clamp(280px,32vw,500px)]">
            <h2 className={h2}>
              <span data-r="rise">Three bags.</span>
              <span data-r="rise">Every route.</span>
            </h2>
            <p className="mt-[1.2rem] max-w-[28ch] text-mute">One shell, three sizes of ambition. Choose a capacity and the price follows.</p>
            <p ref={hint} className="mt-8 font-display text-[.9rem] font-semibold text-ink">
              Keep scrolling to travel along
            </p>
          </div>

          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}

          <div className="flex-none basis-[min(70vw,300px)] self-center px-[2vw] text-forest md:basis-[clamp(240px,26vw,380px)]">
            <h3 className="font-display text-[length:clamp(1.6rem,2.6vw,2.6rem)] leading-none font-extrabold tracking-[-.02em] [font-stretch:115%]">
              Your kit, your route.
            </h3>
            <p className="mt-4 text-mute">Add a bag and it waits for you in the nav. When you’re ready, reserve it with early access.</p>
            <a
              href="#join"
              className="mt-[1.4rem] inline-block min-h-10 rounded-full border-[1.5px] border-ink px-4 py-[.55em] font-display text-[.85rem] font-bold transition-colors duration-300 hover:bg-ink hover:text-bone"
            >
              Get early access
            </a>
          </div>
        </div>
        <div
          className={`absolute right-[var(--pad)] bottom-[calc(1.2rem+env(safe-area-inset-bottom,0px))] left-[var(--pad)] h-[2px] bg-ink/15 md:bottom-[calc(1.6rem+env(safe-area-inset-bottom,0px))] ${reduce ? 'hidden' : ''}`}
        >
          <i ref={fill} className="block h-full origin-left bg-forest [transform:scaleX(0)]" />
        </div>
      </div>
    </section>
  );
}
