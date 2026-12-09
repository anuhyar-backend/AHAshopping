"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BagItem, Product } from "@/lib/data";

type BagContextValue = {
  bag: BagItem[];
  bagPop: boolean;
  addItem: (item: BagItem, fromEl?: HTMLElement | null) => void;
  removeAt: (index: number) => void;
  clearPop: () => void;
};

const BagContext = createContext<BagContextValue | null>(null);
const STORAGE_KEY = "ahaBag3";

export function BagProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagPop, setBagPop] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setBag(JSON.parse(raw) as BagItem[]);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      /* ignore */
    }
  }, [bag, ready]);

  const addItem = useCallback((item: BagItem, fromEl?: HTMLElement | null) => {
    setBag((prev) => [...prev, item]);
    setBagPop(true);

    if (fromEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const bagzone = document.getElementById("bagzone");
      if (!bagzone) return;
      const r = fromEl.getBoundingClientRect();
      const t = bagzone.getBoundingClientRect();
      const fly = document.createElement("img");
      fly.src = `/cut/${item.c}.webp`;
      fly.className = "fly";
      Object.assign(fly.style, {
        left: `${r.left}px`,
        top: `${r.top}px`,
        height: `${r.height}px`,
      });
      document.body.appendChild(fly);
      requestAnimationFrame(() => {
        Object.assign(fly.style, {
          left: `${t.left + t.width / 2 - 20}px`,
          top: `${t.top + 30}px`,
          height: "60px",
          opacity: "0.2",
        });
      });
      setTimeout(() => fly.remove(), 750);
    }
  }, []);

  const removeAt = useCallback((index: number) => {
    setBag((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearPop = useCallback(() => setBagPop(false), []);

  const value = useMemo(
    () => ({ bag, bagPop, addItem, removeAt, clearPop }),
    [bag, bagPop, addItem, removeAt, clearPop],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used within BagProvider");
  return ctx;
}

export function productToBagItem(
  p: Product,
  col?: string,
  size?: string,
): BagItem {
  return {
    id: p.id,
    n: p.n,
    c: p.c,
    col: col || p.cols[0][0],
    s: size || p.sz[0],
  };
}
