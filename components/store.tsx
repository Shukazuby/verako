"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { products, type Colour, type Product } from "@/lib/catalog";

type Line = { slug: string; colour: Colour; size: string; quantity: number };
type State = { bag: Line[]; saved: string[] };
const key = "verako-store-v1";
const initial = '{"bag":[],"saved":[]}';
const change = "verako-store-change";
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(change, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(change, callback);
  };
}
const snapshot = () => localStorage.getItem(key) ?? initial;
const read = (raw: string): State => JSON.parse(raw);
function update(transform: (state: State) => State) {
  localStorage.setItem(key, JSON.stringify(transform(read(snapshot()))));
  window.dispatchEvent(new Event(change));
}
export const lineKey = ({ slug, colour, size }: Line) =>
  [slug, colour, size].join("|");
const Drawer = createContext<(open: boolean) => void>(() => {});
export function StoreProvider({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false);
  return (
    <Drawer.Provider value={setDrawer}>
      <DrawerState.Provider value={drawer}>{children}</DrawerState.Provider>
    </Drawer.Provider>
  );
}
const DrawerState = createContext(false);
export const useDrawer = () =>
  [useContext(DrawerState), useContext(Drawer)] as const;
export function useStore() {
  const state = read(useSyncExternalStore(subscribe, snapshot, () => initial));
  const setDrawer = useContext(Drawer);
  const lines = state.bag.flatMap((line) => {
    const product = products.find((p) => p.slug === line.slug);
    return product ? [{ ...line, product }] : [];
  });
  return {
    lines,
    saved: state.saved,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce(
      (sum, line) => sum + line.quantity * line.product.price,
      0,
    ),
    toggle(slug: string) {
      update((current) => ({
        ...current,
        saved: current.saved.includes(slug)
          ? current.saved.filter((id) => id !== slug)
          : [...current.saved, slug],
      }));
    },
    add(product: Product, colour: Colour, size: string) {
      const line = { slug: product.slug, colour, size, quantity: 1 };
      update((current) => ({
        ...current,
        bag: current.bag.some((item) => lineKey(item) === lineKey(line))
          ? current.bag.map((item) =>
              lineKey(item) === lineKey(line)
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            )
          : [...current.bag, line],
      }));
      setDrawer(true);
    },
    quantity(id: string, delta: number) {
      update((current) => ({
        ...current,
        bag: current.bag
          .map((line) =>
            lineKey(line) === id
              ? { ...line, quantity: line.quantity + delta }
              : line,
          )
          .filter((line) => line.quantity > 0),
      }));
    },
    clear() {
      update((current) => ({ ...current, bag: [] }));
    },
  };
}
