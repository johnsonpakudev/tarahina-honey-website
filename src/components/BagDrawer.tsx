"use client";

import { useEffect } from "react";
import { useBag } from "@/context/BagContext";
import { PRODUCT_NAME, formatMoney } from "@/lib/product-data";

export function BagDrawer() {
  const {
    items,
    isOpen,
    checkoutConfirmed,
    subtotal,
    closeBag,
    updateQty,
    removeItem,
    confirmCheckout,
  } = useBag();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBag();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBag]);

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeBag}
        aria-hidden={!isOpen}
      />

      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col border-l border-slateborder bg-charcoal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-slateborder px-6 py-6">
          <h3 className="font-serif text-2xl tracking-[0.08em] text-ivory">
            Your Bag
          </h3>
          <button
            type="button"
            onClick={closeBag}
            className="cursor-pointer px-2 text-2xl leading-none font-light text-muted hover:text-gold"
            aria-label="Close bag"
          >
            &times;
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <p className="font-serif text-xl text-ivory/80 mb-2">
                Your bag is empty
              </p>
              <p className="text-xs tracking-wide text-muted">
                Select an edition from the reserve release to begin.
              </p>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={`${item.editionId}-${index}`}
                className="flex gap-4 border-b border-slateborder pb-6"
              >
                <div className="flex h-20 w-16 flex-shrink-0 items-center justify-center border border-slateborder bg-obsidian">
                  <div className="h-10 w-6 rounded-t-full rounded-b-sm bg-gradient-to-b from-[#E4B83A] to-[#B65110]" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif text-lg leading-tight text-ivory">
                        {PRODUCT_NAME}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="cursor-pointer text-[10px] tracking-[0.14em] text-muted uppercase hover:text-gold"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] text-muted">{item.edition}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <div className="flex items-center border border-slateborder">
                      <button
                        type="button"
                        onClick={() => updateQty(index, -1)}
                        className="cursor-pointer px-2.5 py-1 text-xs text-ivory hover:text-gold"
                        aria-label="Decrease quantity"
                      >
                        &minus;
                      </button>
                      <span className="px-2.5 text-xs text-ivory">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(index, 1)}
                        className="cursor-pointer px-2.5 py-1 text-xs text-ivory hover:text-gold"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs tracking-wider text-ivory">
                      {formatMoney(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="space-y-4 border-t border-slateborder bg-obsidian/60 px-6 py-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[11px] tracking-[0.18em] text-muted uppercase">
              Subtotal
            </span>
            <span className="tracking-wider text-ivory">
              {formatMoney(subtotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={confirmCheckout}
            disabled={items.length === 0}
            className="w-full cursor-pointer bg-gold py-4 text-xs font-medium tracking-[0.24em] text-obsidian uppercase transition-colors hover:bg-goldhover disabled:cursor-not-allowed disabled:opacity-40"
          >
            Proceed to Checkout
          </button>
          {checkoutConfirmed && (
            <div className="border border-gold/40 bg-charcoal px-4 py-3 text-center text-xs leading-relaxed text-ivory/90">
              Thank you. Your reservation request has been recorded for this
              interactive preview.
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
