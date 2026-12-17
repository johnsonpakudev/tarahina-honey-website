"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type BagItem = {
  editionId: string;
  edition: string;
  price: number;
  qty: number;
};

type BagContextValue = {
  items: BagItem[];
  isOpen: boolean;
  checkoutConfirmed: boolean;
  totalQty: number;
  subtotal: number;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: Omit<BagItem, "qty">) => void;
  updateQty: (index: number, delta: number) => void;
  removeItem: (index: number) => void;
  confirmCheckout: () => void;
};

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutConfirmed, setCheckoutConfirmed] = useState(false);

  const openBag = useCallback(() => {
    setCheckoutConfirmed(false);
    setIsOpen(true);
  }, []);

  const closeBag = useCallback(() => {
    setIsOpen(false);
  }, []);

  const addItem = useCallback(
    (item: Omit<BagItem, "qty">) => {
      setItems((prev) => {
        const existing = prev.find((entry) => entry.editionId === item.editionId);
        if (existing) {
          return prev.map((entry) =>
            entry.editionId === item.editionId
              ? { ...entry, qty: entry.qty + 1 }
              : entry,
          );
        }
        return [...prev, { ...item, qty: 1 }];
      });
      setCheckoutConfirmed(false);
      setIsOpen(true);
    },
    [],
  );

  const updateQty = useCallback((index: number, delta: number) => {
    setItems((prev) => {
      const next = [...prev];
      const target = next[index];
      if (!target) return prev;
      const qty = target.qty + delta;
      if (qty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...target, qty };
      }
      return next;
    });
  }, []);

  const removeItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const confirmCheckout = useCallback(() => {
    setCheckoutConfirmed(true);
  }, []);

  const totalQty = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      checkoutConfirmed,
      totalQty,
      subtotal,
      openBag,
      closeBag,
      addItem,
      updateQty,
      removeItem,
      confirmCheckout,
    }),
    [
      items,
      isOpen,
      checkoutConfirmed,
      totalQty,
      subtotal,
      openBag,
      closeBag,
      addItem,
      updateQty,
      removeItem,
      confirmCheckout,
    ],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error("useBag must be used within BagProvider");
  }
  return ctx;
}
