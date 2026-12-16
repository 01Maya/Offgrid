'use client';
import { useEffect, useRef, useState } from 'react';
import { useKit } from '@/context/KitContext';
import { useFrame } from '@/hooks/useFrame';
import { useScrollLock } from '@/hooks/useScrollLock';
import { clamp } from '@/lib/utils';

const LINKS = [
  ['Gear', '#collection'],
  ['Features', '#features'],
  ['Field notes', '#field'],
  ['Craft', '#specs'],
  ['Early access', '#join'],
] as const;

type NavState = { solid: boolean; light: boolean; hide: boolean; active: string };

const btn =
  'min-h-10 rounded-full border-[1.5px] border-current px-[1.1em] py-[.55em] text-[.88rem] font-bold transition-colors duration-300 hover:border-dune hover:bg-dune hover:text-ink max-[380px]:px-[.85em] max-[380px]:text-[.82rem]';

export default function Nav() {
  const { kit, drawer, setDrawer, popKey } = useKit();
  const [menu, setMenu] = useState(false);
  const [s, setS] = useState<NavState>({ solid: false, light: false, hide: false, active: '' });
  const prog = useRef<HTMLElement>(null);
  const last = useRef(0);
  const overlayOpen = useRef(false);

  useEffect(() => {
    overlayOpen.current = menu || drawer;
  }, [menu, drawer]);

  useScrollLock(menu);

  useEffect(() => {
    if (drawer) setMenu(false);
  }, [drawer]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  useFrame(({ y, vw, vh }) => {
    let theme = 'dark';
    for (const el of document.querySelectorAll<HTMLElement>('[data-theme]')) {
      const r = el.getBoundingClientRect();
      if (r.top <= 50 && r.bottom > 50) {
        theme = el.dataset.theme ?? 'dark';
        break;
      }
    }
    let active = '';
    for (const [, href] of LINKS) {
      const el = document.querySelector(href);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= vh * 0.4 && r.bottom > vh * 0.4) active = href;
    }
    const down = vw > 820 && y > last.current + 6 && y > 300;
    const up = y < last.current - 6 || y < 300 || vw <= 820;
    setS((p) => {
      const hide = overlayOpen.current ? p.hide : down ? true : up ? false : p.hide;
      const n = { solid: y > 20, light: theme === 'light', hide, active };
      return n.solid === p.solid && n.light === p.light && n.hide === p.hide && n.active === p.active ? p : n;
    });
    last.current = y;
    if (prog.current) {
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      prog.current.style.transform = `scaleX(${clamp(y / max, 0, 1)})`;
    }
    if (vw > 820) setMenu(false);
  });

  const solid = s.solid && !menu;
  const light = s.light && !menu;
  const underline = (on: boolean) =>
    on ? 'after:[transform:scaleX(1)]' : 'after:[transform:scaleX(0)] hover:after:[transform:scaleX(1)]';

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-60 grid grid-cols-[1fr_auto_1fr] items-center pl-[var(--padl)] pr-[var(--padr)] font-display transition-[transform,background-color,color,padding] duration-500 max-md:grid-cols-[1fr_auto] ${
          solid
            ? 'pt-[calc(.6rem+env(safe-area-inset-top,0px))] pb-[.6rem] backdrop-blur-[14px]'
            : 'pt-[calc(.9rem+env(safe-area-inset-top,0px))] pb-[.9rem]'
        } ${light ? 'text-ink' : 'text-bone'} ${solid ? (light ? 'bg-bone/85' : 'bg-moss/80') : 'bg-transparent'} ${
          s.hide && !menu ? '[transform:translateY(-110%)]' : ''
        }`}
      >
        <a href="#top" className="justify-self-start text-[1.2rem] font-black tracking-[-.01em] [font-stretch:130%] max-[380px]:text-[1.05rem]">
          OFFGRID
        </a>
        <div className="flex gap-[clamp(1.2rem,3vw,2.8rem)] max-md:hidden">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`relative py-[.3rem] text-[.95rem] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-current after:transition-transform after:duration-500 max-lg:last:hidden ${underline(s.active === href)}`}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-[.7rem] justify-self-end max-[380px]:gap-[.45rem]">
          <button id="kitbtn" className={btn} aria-haspopup="dialog" aria-controls="drawer" onClick={() => setDrawer(true)}>
            Kit{' '}
            <span key={popKey} className={`inline-block min-w-[1ch] text-center ${popKey ? 'animate-pop' : ''}`}>
              {kit.length}
            </span>
          </button>
          <button className={`${btn} md:hidden`} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
            {menu ? 'Close' : 'Menu'}
          </button>
        </div>
        <i
          ref={prog}
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-dune [transform:scaleX(0)] ${menu ? 'opacity-0' : ''}`}
        />
      </nav>

      <div
        id="menu"
        aria-hidden={!menu}
        inert={!menu}
        className={`fixed inset-0 z-55 flex flex-col gap-[.3rem] overflow-y-auto overscroll-contain bg-forest pt-24 pb-12 pl-[var(--padl)] pr-[var(--padr)] transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] before:mt-auto after:mb-auto md:hidden land:flex-row land:flex-wrap land:content-center land:gap-x-8 land:pt-[4.5rem] land:before:hidden land:after:hidden ${
          menu ? 'visible [clip-path:inset(0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'
        }`}
      >
        {LINKS.slice(0, 4).map(([label, href], i) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenu(false)}
            style={{ transitionDelay: menu ? `${200 + i * 70}ms` : '0ms' }}
            className={`font-display text-[length:clamp(2.4rem,12vw,4.2rem)] font-extrabold leading-[1.05] tracking-[-.03em] text-bone [font-stretch:115%] transition-[opacity,transform] duration-600 land:text-[length:clamp(1.6rem,6vw,2.4rem)] ${
              menu ? 'opacity-100 [transform:none]' : 'opacity-0 [transform:translateY(40%)]'
            }`}
          >
            {label}
          </a>
        ))}
        <p className="mt-8 max-w-[24ch] text-sand land:hidden">Luggage for the places the signal doesn’t reach.</p>
        <a
          href="#join"
          onClick={() => setMenu(false)}
          style={{ transitionDelay: menu ? '480ms' : '0ms' }}
          className={`mt-[1.4rem] self-start rounded-full bg-sand px-[1.6em] py-[.95em] font-display text-base font-extrabold leading-none text-forest transition-[opacity,transform] duration-600 land:mt-0 ${
            menu ? 'opacity-100 [transform:none]' : 'opacity-0 [transform:translateY(40%)]'
          }`}
        >
          Get early access
        </a>
      </div>
    </>
  );
}
