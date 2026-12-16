'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export type KitItem = { id: string; name: string; size: string; price: number; quantity: number };

type KitCtx = {
  kit: KitItem[];
  setQuantity: (item: KitItem, quantity: number) => void;
  remove: (id: string) => void;
  drawer: boolean;
  setDrawer: (open: boolean) => void;
  toast: string;
  toastOn: boolean;
  popKey: number;
};

const Ctx = createContext<KitCtx | null>(null);

export function useKit() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useKit must be used inside <KitProvider>');
  return c;
}

export function KitProvider({ children }: { children: ReactNode }) {
  const [kit, setKit] = useState<KitItem[]>([]);
  const [drawer, setDrawerState] = useState(false);
  const [toast, setToast] = useState('');
  const [toastOn, setToastOn] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const kitRef = useRef<KitItem[]>([]);

  const notify = useCallback((m: string) => {
    setToast(m);
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), 3200);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const setDrawer = useCallback((open: boolean) => {
    setDrawerState(open);
    if (open) {
      clearTimeout(timer.current);
      setToastOn(false);
    }
  }, []);

  const setQuantity = useCallback(
    (item: KitItem, quantity: number) => {
      const current = kitRef.current.find((k) => k.id === item.id);
      const next = quantity <= 0
        ? kitRef.current.filter((k) => k.id !== item.id)
        : current
          ? kitRef.current.map((k) => (k.id === item.id ? { ...k, quantity } : k))
          : [...kitRef.current, { ...item, quantity }];
      kitRef.current = next;
      setKit(next);
      if (!current && quantity > 0) {
        notify(`${item.name} added to your kit`);
        setPopKey((k) => k + 1);
      } else if (current && quantity <= 0) {
        notify(`${current.name} removed from your kit`);
      }
    },
    [notify],
  );

  const remove = useCallback(
    (id: string) => {
      const item = kitRef.current.find((i) => i.id === id);
      const next = kitRef.current.filter((i) => i.id !== id);
      kitRef.current = next;
      setKit(next);
      if (item) notify(`${item.name} removed from your kit`);
    },
    [notify],
  );

  const value = useMemo(
    () => ({ kit, setQuantity, remove, drawer, setDrawer, toast, toastOn, popKey }),
    [kit, setQuantity, remove, drawer, setDrawer, toast, toastOn, popKey],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
