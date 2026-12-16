'use client';
import { useRef, useState, type FormEvent } from 'react';
import { useReveal } from '@/hooks/useReveal';

const EMAIL = /^\S+@\S+\.\S+$/;

export default function Join() {
  const sec = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  useReveal(sec);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (EMAIL.test(email.trim())) {
      setMsg('You’re on the list. We’ll write when the next release ships.');
      setEmail('');
    } else {
      setMsg('Enter a valid email address.');
    }
  };

  return (
    <section ref={sec} id="join" data-theme="light" className="px-[var(--pad)] pt-[clamp(6rem,18vh,12rem)] pb-10">
      <h2 className="font-display text-[length:clamp(2.6rem,15vw,5rem)] leading-[.82] font-black tracking-[-.04em] text-forest [font-stretch:60%] md:text-[length:clamp(3rem,14vw,14rem)]">
        <span data-r="rise">Leave the grid.</span>
      </h2>
      <p className="mt-8 max-w-[34ch] text-mute">Be first to know when the next release opens. One email, no noise.</p>
      <form onSubmit={submit} noValidate className="mt-6 flex max-w-[660px] flex-col gap-4 md:flex-row md:flex-wrap">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          aria-label="Email address"
          autoComplete="email"
          className="w-full rounded-none border-0 border-b-2 border-ink bg-transparent py-4 text-inherit focus:border-dune focus:outline-none md:flex-[1_1_240px]"
        />
        <button
          type="submit"
          className="rounded-full bg-forest px-[1.8rem] py-4 font-display font-extrabold text-bone transition-colors duration-300 hover:bg-dune hover:text-ink max-md:w-full"
        >
          Get early access
        </button>
      </form>
      <p role="status" className="mt-4 min-h-6 text-mute">{msg}</p>
      <footer className="mt-20 flex flex-wrap justify-between gap-4 font-display text-[.9rem] text-mute max-md:mt-12">
        <span>OFFGRID Travel Goods</span>
        <span>Built to be repaired, for life.</span>
      </footer>
    </section>
  );
}
