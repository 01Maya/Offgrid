'use client';
import { useEffect, useRef } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { clamp, prefersReducedMotion } from '@/lib/utils';

const LETTERS = 'OFFGRID'.split('');

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const stick = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const herocase = useRef<HTMLDivElement>(null);
  const bigcase = useRef<HTMLImageElement>(null);
  const lede = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLParagraphElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const fit = useRef<number[] | null>(null);

  /** Width of the word at 100px for three font widths, so the scroll handler never has to re-measure. */
  const measure = () => {
    const w = word.current;
    if (!w) return;
    const size = w.style.fontSize;
    const vars = w.style.fontVariationSettings;
    w.style.fontSize = '100px';
    fit.current = [50, 100, 150].map((v) => {
      w.style.fontVariationSettings = `'wdth' ${v}`;
      return w.getBoundingClientRect().width || 1;
    });
    w.style.fontSize = size;
    w.style.fontVariationSettings = vars;
  };

  const request = useFrame(({ y, vw, vh }) => {
    const h = hero.current;
    const w = word.current;
    const hc = herocase.current;
    const bc = bigcase.current;
    const st = stick.current;
    if (!h || !w || !hc || !bc || !st || prefersReducedMotion()) return;

    const p = clamp(y / Math.max(1, h.offsetHeight - vh), 0, 1);
    const e = p * p * (3 - 2 * p);
    const m = mouse.current;

    if (!fit.current) measure();
    const f = fit.current ?? [1, 1, 1];
    const wd = 50 + e * 100;
    const t = wd <= 100 ? (wd - 50) / 50 : (wd - 100) / 50;
    const a = wd <= 100 ? f[0] : f[1];
    const b = wd <= 100 ? f[1] : f[2];
    const w100 = a + (b - a) * t;
    const fitSize = (100 * Math.min(vw * 0.94, vw - Math.max(24, vw * 0.04))) / w100;

    w.style.fontVariationSettings = `'wdth' ${wd}`;
    w.style.fontSize = `${Math.min(fitSize, vw > vh ? vh * 0.34 : vh * 0.5)}px`;
    w.style.transform = `translate(-50%,-50%) translateY(${-e * 8}vh)`;
    hc.style.transform = `translate3d(${m.x * 30}px,${(e * 14 * vh) / 100 + m.y * 20}px,0) scale(${1 + e * 0.6}) rotate(${-7 + e * 7}deg)`;
    bc.style.transform = `perspective(1200px) rotateY(${m.x * 16}deg) rotateX(${-m.y * 10}deg)`;
    if (lede.current) lede.current.style.opacity = String(1 - clamp(p * 3.2, 0, 1));
    if (cue.current) cue.current.style.opacity = String(1 - clamp(p * 8, 0, 1));
    st.querySelectorAll<HTMLElement>('[data-fade]').forEach((x) => (x.style.opacity = String(1 - clamp(p * 4, 0, 1))));
  });

  useEffect(() => {
    const reset = () => {
      fit.current = null;
      request();
    };
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
      const g = glow.current;
      if (g && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
        g.style.left = `${e.clientX}px`;
        g.style.top = `${Math.min(e.clientY, window.innerHeight)}px`;
      }
      request();
    };
    window.addEventListener('resize', reset);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.fonts?.ready.then(reset);
    return () => {
      window.removeEventListener('resize', reset);
      window.removeEventListener('mousemove', onMove);
    };
  }, [request]);

  return (
    <header ref={hero} id="top" data-theme="dark" className="h-[220vh] bg-forest">
      <div
        ref={stick}
        className="sticky top-0 grid h-svh min-h-[320px] place-items-center overflow-hidden land:grid-cols-[1.05fr_1fr] land:px-[var(--pad)]"
      >
        <div
          ref={glow}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[60vmax] w-[60vmax] [transform:translate(-50%,-50%)] bg-[radial-gradient(closest-side,rgba(216,197,160,.16),transparent_70%)] max-md:h-[120vmax] max-md:w-[120vmax]"
        />
        <p
          data-fade
          className="absolute top-[calc(5.4rem+env(safe-area-inset-top,0px))] left-[var(--padl)] z-3 font-display text-[.78rem] font-semibold uppercase tracking-[.16em] text-sand short:hidden land:hidden"
        >
          Travel goods, Spring 2027
        </p>

        <div
          ref={word}
          aria-label="OFFGRID"
          style={{ fontVariationSettings: "'wdth' 50" }}
          className="absolute top-[46%] left-1/2 z-1 text-[13vw] leading-[.8] font-black tracking-[-.03em] whitespace-nowrap text-sand font-display [transform:translate(-50%,-50%)] max-md:top-[25%] short:top-[22%] land:top-[31%]"
        >
          {LETTERS.map((c, i) => (
            <i
              key={i}
              aria-hidden="true"
              style={{ animationDelay: `${i * 70 + 150}ms` }}
              className="inline-block animate-up not-italic opacity-0 [transform:translateY(55%)]"
            >
              {c}
            </i>
          ))}
        </div>

        <div
          ref={herocase}
          style={{ transform: 'rotate(-7deg)' }}
          className="relative z-2 -mt-[4vh] will-change-transform max-md:mt-[8vh] land:col-start-2 land:mt-[10vh]"
        >
          <img
            ref={bigcase}
            src="/images/case.webp"
            alt="White hard-shell carry-on suitcase with extended handle"
            className="h-[min(56vh,115vw)] w-auto animate-drop drop-shadow-[0_4vh_5vh_rgba(0,0,0,.5)] max-md:h-[min(46vh,105vw)] short:h-[min(40vh,100vw)] land:h-[56vh]"
          />
        </div>

        <div data-fade className="absolute top-[63%] left-[clamp(1rem,23vw,24rem)] z-3 hidden max-w-[16ch] flex-col gap-[.4rem] text-[1.05rem] leading-[1.25] text-bone xl:flex land:hidden">
          <b className="font-display text-[.78rem] font-bold tracking-[.16em] text-dune after:mt-2 after:block after:h-[1.5px] after:w-10 after:bg-dune">01</b>
          <span>Bonded polycarbonate shell, just 2.9 kg.</span>
        </div>
        <div data-fade className="absolute top-[63%] right-[clamp(1rem,23vw,24rem)] z-3 hidden max-w-[16ch] flex-col items-end gap-[.4rem] text-right text-[1.05rem] leading-[1.25] text-bone xl:flex land:hidden">
          <b className="font-display text-[.78rem] font-bold tracking-[.16em] text-dune after:mt-2 after:ml-auto after:block after:h-[1.5px] after:w-10 after:bg-dune">02</b>
          <span>Silent 360° spinner wheels.</span>
        </div>

        <div
          ref={lede}
          className="absolute bottom-[calc(4vh+env(safe-area-inset-bottom,0px))] left-[var(--padl)] z-3 max-w-[min(34ch,70vw)] max-md:right-[var(--padr)] max-md:max-w-none land:bottom-[6vh] land:max-w-[min(30ch,44vw)]"
        >
          <p className="max-w-[16ch] text-[length:clamp(1.3rem,2.1vw,2.1rem)] leading-[1.05] text-bone max-md:max-w-[18ch] max-md:text-[1.4rem] short:text-[1.2rem] land:max-w-[20ch] land:text-[1.15rem]">
            Luggage for the places the signal doesn’t reach.
          </p>
          <div className="mt-[1.2rem] flex flex-wrap items-center gap-4 land:mt-[.7rem] land:gap-[.7rem]">
            <a
              href="#collection"
              className="rounded-full bg-sand px-[1.6em] py-[.95em] font-display text-[.9rem] font-extrabold whitespace-nowrap text-forest transition-colors duration-300 hover:bg-bone short:px-[1.3em] short:py-[.8em] land:text-[.8rem]"
            >
              Explore the collection
            </a>
            <a href="#specs" className="border-b-[1.5px] border-dune pb-[2px] font-display text-[.9rem] font-bold text-bone">
              Our craft
            </a>
          </div>
        </div>

        <p
          ref={cue}
          className="absolute right-[var(--padr)] bottom-[calc(4vh+env(safe-area-inset-bottom,0px))] z-3 hidden items-center gap-[.7rem] font-display text-[.9rem] font-semibold text-sand md:flex land:hidden"
        >
          Scroll
          <b className="block h-12 w-px origin-top animate-drip bg-sand" />
        </p>
      </div>
    </header>
  );
}
