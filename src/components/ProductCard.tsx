'use client';
import { type MouseEvent } from 'react';
import { useKit } from '@/context/KitContext';
import type { Product } from '@/data/products';
import { money } from '@/lib/utils';

const sizeBtn =
  'min-h-10 rounded-full border-[1.5px] border-ink px-4 py-[.55em] font-display text-[.85rem] font-bold transition-colors duration-300 max-[380px]:px-3';

export default function ProductCard({ p }: { p: Product }) {
  const { kit, setQuantity } = useKit();
  const size = p.sizes[0];
  const quantity = kit.find((item) => item.id === p.id)?.quantity ?? 0;
  const item = { id: p.id, name: p.name, size: size.label, price: size.price, quantity };

  const tilt = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  return (
    <article
      data-r="fade"
      className="flex-none basis-[clamp(270px,min(30vw,46vh),440px)] max-md:basis-[min(78vw,46svh,420px)] short:basis-[min(70vw,40svh)]"
    >
      <div
        data-r="clip"
        onMouseMove={tilt}
        onMouseLeave={(e) => (e.currentTarget.style.transform = '')}
        className="relative aspect-[4/5] overflow-hidden bg-sand"
      >
        <img src={p.img} alt={p.name} style={{ objectPosition: p.pos }} className="h-full w-full object-cover" />
      </div>
      <div className="flex min-h-[2.4rem] items-baseline justify-between gap-4 pt-[.9rem]">
        <h3 className="font-display text-[1.2rem] font-bold tracking-[-.01em] [font-stretch:110%] max-md:text-[1.05rem]">{p.name}</h3>
        <span className="font-display font-semibold tabular-nums [font-stretch:110%]">{money(size.price)}</span>
      </div>
      <p className="mt-[.2rem] mb-[.9rem] min-h-[2.6em] line-clamp-2 text-base leading-[1.3] text-mute max-md:text-[.95rem] short:hidden">{p.desc}</p>
      <div className="flex min-h-10 items-center justify-end gap-[.6rem] short:mt-3">
        {quantity === 0 ? (
          <button
            onClick={() => setQuantity(item, 1)}
            aria-label={`Add ${p.name} to your kit`}
            className={`${sizeBtn} hover:bg-ink hover:text-bone`}
          >
            Add to kit
          </button>
        ) : (
          <div className="inline-flex items-center gap-[.4rem] rounded-full border-[1.5px] border-ink p-[2px]" role="group" aria-label={`${p.name} quantity`}>
            <button
              onClick={() => setQuantity(item, quantity - 1)}
              aria-label={`Remove one ${p.name}`}
              className="size-9 rounded-full font-display text-lg font-bold transition-colors hover:bg-ink hover:text-bone"
            >
              −
            </button>
            <span aria-live="polite" className="min-w-8 text-center font-display text-[.9rem] font-bold tabular-nums">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(item, quantity + 1)}
              aria-label={`Add one ${p.name}`}
              className="size-9 rounded-full font-display text-lg font-bold transition-colors hover:bg-ink hover:text-bone"
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
