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
  /** Composite: oceanEditionId-packageId */
  skuId: string;
  oceanEditionId: string;
  oceanEdition: string;
  packageId: string;
  packageName: string;
  label: string;
  price: number;
  image: string;
  qty: number;
};

export type GiftOptions = {
  isGift: boolean;
  message: string;
  wrapNote: boolean;
};

type BagContextValue = {
  items: BagItem[];
  isOpen: boolean;
  gift: GiftOptions;
  checkoutError: string | null;
  isCheckingOut: boolean;
  selectedOceanId: string;
  selectedPackageId: string;
  totalQty: number;
  subtotal: number;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: Omit<BagItem, "qty">) => void;
  updateQty: (index: number, delta: number) => void;
  removeItem: (index: number) => void;
  setGift: (patch: Partial<GiftOptions>) => void;
  setSelectedOceanId: (id: string) => void;
  setSelectedPackageId: (id: string) => void;
  startCheckout: () => Promise<void>;
};

const defaultGift: GiftOptions = {
  isGift: false,
  message: "",
  wrapNote: false,
};

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [gift, setGiftState] = useState<GiftOptions>(defaultGift);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [selectedOceanId, setSelectedOceanId] = useState("cod");
  const [selectedPackageId, setSelectedPackageId] = useState("single");

  const openBag = useCallback(() => {
    setCheckoutError(null);
    setIsOpen(true);
  }, []);

  const closeBag = useCallback(() => {
    setIsOpen(false);
  }, []);

  const addItem = useCallback((item: Omit<BagItem, "qty">) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.skuId === item.skuId);
      if (existing) {
        return prev.map((entry) =>
          entry.skuId === item.skuId
            ? { ...entry, qty: entry.qty + 1 }
            : entry,
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setCheckoutError(null);
    setIsOpen(true);
  }, []);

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

  const setGift = useCallback((patch: Partial<GiftOptions>) => {
    setGiftState((prev) => ({ ...prev, ...patch }));
  }, []);

  const startCheckout = useCallback(async () => {
    if (items.length === 0 || isCheckingOut) return;

    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            skuId: item.skuId,
            oceanEditionId: item.oceanEditionId,
            packageId: item.packageId,
            qty: item.qty,
          })),
          gift: gift.isGift
            ? {
                message: gift.message.trim(),
                wrapNote: gift.wrapNote,
              }
            : null,
        }),
      });

      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Unable to start checkout.");
      }

      window.location.href = data.url;
    } catch (error) {
      setCheckoutError(
        error instanceof Error ? error.message : "Unable to start checkout.",
      );
      setIsCheckingOut(false);
    }
  }, [gift, isCheckingOut, items]);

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
      gift,
      checkoutError,
      isCheckingOut,
      selectedOceanId,
      selectedPackageId,
      totalQty,
      subtotal,
      openBag,
      closeBag,
      addItem,
      updateQty,
      removeItem,
      setGift,
      setSelectedOceanId,
      setSelectedPackageId,
      startCheckout,
    }),
    [
      items,
      isOpen,
      gift,
      checkoutError,
      isCheckingOut,
      selectedOceanId,
      selectedPackageId,
      totalQty,
      subtotal,
      openBag,
      closeBag,
      addItem,
      updateQty,
      removeItem,
      setGift,
      startCheckout,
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
