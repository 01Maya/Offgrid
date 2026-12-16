'use client';
import { useRef } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { useReveal } from '@/hooks/useReveal';
import { h2 } from '@/lib/styles';
import { prefersReducedMotion } from '@/lib/utils';

const row = 'grid grid-cols-1 items-end gap-[var(--pad)] md:grid-cols-12';
const frame = 'relative overflow-hidden bg-sand';
const par = 'absolute -top-[8%] left-0 h-[116%] w-full object-cover will-change-transform';

export default function FieldNotes() {
  const sec = useRef<HTMLElement>(null);
  useReveal(sec);

  useFrame(({ vh }) => {
    if (prefersReducedMotion()) return;
    sec.current?.querySelectorAll<HTMLImageElement>('[data-par]').forEach((im) => {
      const r = im.parentElement?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > vh) return;
      const d = (r.top + r.height / 2 - vh / 2) / vh;
      im.style.transform = `translate3d(0,${d * -7}%,0)`;
    });
  });

  return (
    <section ref={sec} id="field" data-theme="light" className="grid gap-[clamp(4rem,10vh,8rem)] px-[var(--pad)] py-[clamp(5rem,14vh,10rem)]">
      <div className={row}>
        <div data-r="clip" className={`${frame} aspect-[4/5] md:col-[1/8] md:aspect-square`}>
          <img
            data-par
            src="/images/beach.jpg"
            alt="Four hard-shell suitcases stacked on a beach in sand, sage, pink and lime"
            className={`${par} saturate-[.7] sepia-[.12]`}
          />
        </div>
        <div className="pb-4 md:col-[8/13]">
          <h2 className={h2}>
            <span data-r="rise">Built for the long way round.</span>
          </h2>
          <p className="mt-[1.2rem] max-w-[34ch] text-mute">
            A week of sun, salt and sand is a harder test than any lab. Four finishes, one shoreline, and the palette for our next release.
          </p>
        </div>
      </div>

      <div className={row}>
        <div className="order-2 pb-4 md:order-none md:col-[1/6]">
          <q data-r="rise" className="block text-[length:clamp(1.8rem,3.4vw,3.4rem)] leading-[1.02] text-forest italic [quotes:none]">
            The best trips start with a bag you stop thinking about.
          </q>
          <small className="mt-4 block font-display text-[.85rem] font-semibold text-mute">Field note, Lisbon to Tangier</small>
        </div>
        <div data-r="clip" className={`${frame} aspect-[1199/1000] md:col-[6/13]`}>
          <img
            data-par
            src="/images/traveller.jpg"
            alt="Traveller in a long black coat walking with a black cabin suitcase"
            className={par}
          />
        </div>
      </div>
    </section>
  );
}
