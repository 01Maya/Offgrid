'use client';
import { useKit } from '@/context/KitContext';

/** Confirmation pill. Tapping it opens the kit drawer. */
export default function Toast() {
  const { toast, toastOn, setDrawer } = useKit();
  return (
    <div
      role="status"
      aria-live="polite"
      onClick={() => setDrawer(true)}
      className={`fixed bottom-[calc(1.2rem+env(safe-area-inset-bottom,0px))] left-1/2 z-90 max-w-[calc(100vw-2rem)] cursor-pointer rounded-full bg-forest px-[1.3em] py-[.8em] text-center font-display text-[.9rem] font-bold text-bone shadow-[0_10px_30px_rgba(0,0,0,.25)] transition-[transform,visibility] duration-600 ease-[cubic-bezier(.2,.8,.2,1)] ${
        toastOn ? 'visible [transform:translate(-50%,0)]' : 'pointer-events-none invisible [transform:translate(-50%,300%)]'
      }`}
    >
      {toast}
    </div>
  );
}
