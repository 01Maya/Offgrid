'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { features } from '@/data/features';
import { useFrame } from '@/hooks/useFrame';
import { useReveal } from '@/hooks/useReveal';
import { eyebrow, h2 } from '@/lib/styles';
import { prefersReducedMotion } from '@/lib/utils';

const EASE = 'ease-[cubic-bezier(.2,.8,.2,1)]';

export default function Features() {
  const sec = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const touched = useRef(false);
  const [selectedNumber, setSelectedNumber] = useState(1);
  const [mobile, setMobile] = useState(false);

  useReveal(sec);

  useEffect(() => {
    const on = () => setMobile(window.innerWidth < 820);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  useFrame(({ vh }) => {
    const r = sec.current?.getBoundingClientRect();
    visible.current = !!r && r.top < vh * 0.6 && r.bottom > vh * 0.4;
  });

  useEffect(() => {
    const id = setInterval(() => {
      if (visible.current && !touched.current && !prefersReducedMotion()) {
        setSelectedNumber((number) => (number % features.length) + 1);
      }
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const pick = (number: number) => {
    touched.current = true;
    setSelectedNumber(number);
  };

  const f = features[selectedNumber - 1];
  const zoom = 1 + (f.z - 1) * (mobile ? 0.55 : 1);
  const caseStyle: CSSProperties = {
    transform: `translate(${(50 - f.x) * zoom}%, ${(50 - f.y) * zoom}%) scale(${zoom})`,
    transformOrigin: '50% 50%',
  };

  return (
    <section ref={sec} id="features" data-theme="light" className="bg-bone px-[var(--pad)] py-[clamp(5rem,14vh,10rem)]">
      <div className="mb-[clamp(2.5rem,7vh,5rem)] max-w-[44rem]">
        <span data-r="rise" className={eyebrow}>Features</span>
        <h2 className={h2}>
          <span data-r="rise">Every detail, tested on the road.</span>
        </h2>
        <p className="mt-[1.2rem] max-w-[36ch] text-mute">Tap a feature, or a number on the bag, to take a closer look.</p>
      </div>

      <div className="grid min-w-0 items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-[clamp(2rem,6vw,6rem)] md:max-[1100px]:grid-cols-2 md:max-[1100px]:gap-8">
        <div className="relative grid h-[clamp(22rem,58svh,30rem)] min-w-0 place-items-center overflow-hidden rounded-[4px] bg-forest md:h-[min(78svh,680px)] md:max-[1100px]:h-[min(70vh,560px)] land:h-[min(86svh,420px)]">
          <div
            style={caseStyle}
            className={`relative aspect-[640/1138] h-[84%] max-w-[88%] transition-transform duration-[1100ms] ${EASE}`}
          >
            <img
              src="/images/case.png"
              alt="White hard-shell suitcase with numbered markers for each feature"
              className="h-full w-full drop-shadow-[0_3vh_4vh_rgba(0,0,0,.5)]"
            />
            {features.map((ft, i) => {
              const number = i + 1;
              const selected = number === selectedNumber;
              return (
                <button
                  key={ft.t}
                  aria-label={ft.t}
                  aria-pressed={selected}
                  onClick={() => pick(number)}
                  style={{ left: `${ft.x}%`, top: `${ft.y}%`, transform: `scale(${1 / zoom})` }}
                  className={`absolute -mt-4 -ml-4 size-8 rounded-full font-display text-[.8rem] font-extrabold text-forest transition-[transform,background-color] duration-[1100ms] ${EASE} ${
                    selected ? 'bg-sand' : 'bg-bone'
                  }`}
                >
                  {number}
                  {selected && <span className="absolute -inset-1.5 animate-ring rounded-full border-[1.5px] border-sand" />}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="min-w-0 list-none border-t-[1.5px] border-ink">
          {features.map((ft, i) => {
            const on = i + 1 === selectedNumber;
            return (
              <li key={ft.t} className="border-b-[1.5px] border-ink/20">
                <button
                  aria-expanded={on}
                  onClick={() => pick(i + 1)}
                  className="group grid min-h-14 w-full grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-baseline gap-2 py-[1.15rem] text-left sm:grid-cols-[3rem_minmax(0,1fr)_1.25rem]"
                >
                  <span className="font-display text-[.8rem] font-bold tracking-[.14em] text-gold">0{i + 1}</span>
                  <span
                    className={`font-display text-[length:clamp(1.15rem,1.8vw,1.6rem)] font-bold tracking-[-.01em] transition-colors duration-300 [font-stretch:110%] group-hover:text-forest ${
                      on ? 'text-forest' : 'text-ink/50'
                    }`}
                  >
                    {ft.t}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`font-display text-[1.4rem] leading-none transition-transform duration-500 ${on ? '[transform:rotate(45deg)]' : ''}`}
                  >
                    +
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-600 ${EASE} ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className={`max-w-[40ch] pb-5 pl-[2.25rem] pr-1 text-mute sm:pl-14 ${on ? 'animate-fade-up' : ''}`}>{ft.d}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
