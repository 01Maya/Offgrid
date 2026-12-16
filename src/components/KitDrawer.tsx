'use client';
import { useEffect, useRef, useState } from 'react';
import { useKit } from '@/context/KitContext';
import { useScrollLock } from '@/hooks/useScrollLock';
import { money } from '@/lib/utils';

export default function KitDrawer() {
  const { kit, drawer, setDrawer, remove } = useKit();
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(false);
  const box = useRef<HTMLElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reserveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const wasOpen = useRef(false);

  useScrollLock(drawer);

  useEffect(() => {
    setMsg('');
    setOk(false);
    if (reserveTimer.current) clearTimeout(reserveTimer.current);
  }, [kit]);

  useEffect(() => {
    if (!drawer) setMsg('');
  }, [drawer]);

  useEffect(() => () => {
    if (reserveTimer.current) clearTimeout(reserveTimer.current);
  }, []);

  useEffect(() => {
    const main = document.querySelector('main');
    if (drawer) {
      main?.setAttribute('inert', '');
      closeBtn.current?.focus();
      wasOpen.current = true;
    } else {
      main?.removeAttribute('inert');
      if (wasOpen.current) {
        document.getElementById('kitbtn')?.focus({ preventScroll: true });
        wasOpen.current = false;
      }
    }
    return () => main?.removeAttribute('inert');
  }, [drawer]);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawer(false);
      if (e.key !== 'Tab') return;
      const f = box.current?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href]');
      if (!f || !f.length) return;
      const first = f[0];
      const lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawer, setDrawer]);

  const reserve = () => {
    if (!kit.length) return;
    setMsg('Kit reserved. We’ll email you when early access opens.');
    setOk(true);
    if (reserveTimer.current) clearTimeout(reserveTimer.current);
    reserveTimer.current = setTimeout(() => setOk(false), 1600);
  };

  return (
    <>
      <div
        onClick={() => setDrawer(false)}
        className={`fixed inset-0 z-70 bg-moss/55 transition-[opacity,visibility] duration-500 ${drawer ? 'visible opacity-100' : 'invisible opacity-0'}`}
      />
      <aside
        ref={box}
        id="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your kit"
        aria-hidden={!drawer}
        inert={!drawer}
        className={`fixed inset-y-0 right-0 z-80 flex w-full flex-col bg-bone px-6 pt-[calc(1.2rem+env(safe-area-inset-top,0px))] pb-[calc(1.2rem+env(safe-area-inset-bottom,0px))] transition-[transform,visibility] duration-600 ease-[cubic-bezier(.2,.8,.2,1)] md:w-[min(440px,100vw)] ${
          drawer ? 'visible [transform:none]' : 'invisible [transform:translateX(100%)]'
        }`}
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-ink pb-4">
          <h3 className="font-display text-2xl font-extrabold tracking-[-.02em] [font-stretch:115%]">Your kit</h3>
          <button ref={closeBtn} onClick={() => setDrawer(false)} className="font-display text-[.85rem] font-bold underline underline-offset-[3px]">
            Close
          </button>
        </div>
        <ul className="flex-1 list-none overflow-y-auto overscroll-contain py-2">
          {kit.length === 0 && <li className="py-4 text-mute">Your kit is empty. Add a bag from the collection.</li>}
          {kit.map((k) => (
            <li key={k.id} className="grid animate-li grid-cols-[1fr_auto] gap-x-4 gap-y-[.2rem] border-b border-ink/15 py-4">
              <div className="col-start-1 row-start-1">
                <b className="block font-display font-bold [font-stretch:110%]">{k.name}</b>
                <span className="text-mute">Qty {k.quantity}</span>
              </div>
              <span className="col-start-2 row-start-1 justify-self-end font-display font-semibold">{money(k.price)}</span>
              <button
                onClick={() => remove(k.id)}
                aria-label={`Remove ${k.name}`}
                className="col-start-2 row-start-2 min-h-10 justify-self-end px-1 font-display text-[.85rem] font-bold text-mute underline underline-offset-[3px]"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <div className="pt-4">
          <div className="mb-4 flex items-baseline justify-between font-display font-semibold">
            <span>Total</span>
            <b className="text-[1.6rem] font-extrabold">{money(kit.reduce((a, k) => a + k.price * k.quantity, 0))}</b>
          </div>
          <button
            disabled={!kit.length}
            onClick={reserve}
            className={`w-full rounded-full px-[1.8rem] py-4 font-display font-extrabold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
              ok ? 'bg-dune text-ink' : 'bg-forest text-bone hover:bg-dune hover:text-ink'
            }`}
          >
            Reserve my kit
          </button>
          <p role="status" className="mt-3 min-h-[1.4em] text-mute">{msg}</p>
        </div>
      </aside>
    </>
  );
}
