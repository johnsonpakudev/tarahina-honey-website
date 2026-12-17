"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useBag } from "@/context/BagContext";
import { PURCHASE_ASSURANCES, formatMoney } from "@/lib/product-data";

export function BagDrawer() {
  const {
    items,
    isOpen,
    gift,
    checkoutError,
    isCheckingOut,
    subtotal,
    closeBag,
    updateQty,
    removeItem,
    setGift,
    startCheckout,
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
              <p className="mb-2 font-serif text-xl text-ivory/80">
                Your bag is empty
              </p>
              <p className="text-xs tracking-wide text-muted">
                Choose an ocean edition and package from the reserve to begin.
              </p>
            </div>
          ) : (
            <>
              {items.map((item, index) => (
                <div
                  key={item.skuId}
                  className="flex gap-4 border-b border-slateborder pb-6"
                >
                  <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden border border-slateborder bg-obsidian">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover object-[68%_center]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-lg leading-tight text-ivory">
                            {item.oceanEdition}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted">
                            {item.packageName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="cursor-pointer text-[10px] tracking-[0.14em] text-muted uppercase hover:text-gold"
                        >
                          Remove
                        </button>
                      </div>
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
                        <span className="px-2.5 text-xs text-ivory">
                          {item.qty}
                        </span>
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
              ))}

              <div className="space-y-3 border border-slateborder/80 bg-obsidian/40 px-4 py-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={gift.isGift}
                    onChange={(event) =>
                      setGift({ isGift: event.target.checked })
                    }
                    className="mt-1 accent-[#c69c4e]"
                  />
                  <span>
                    <span className="block text-[11px] tracking-[0.16em] text-ivory uppercase">
                      Send as a gift
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-muted">
                      Ships in presentation packaging. Add a note for the
                      recipient.
                    </span>
                  </span>
                </label>

                {gift.isGift && (
                  <div className="space-y-3 pl-7">
                    <label className="block space-y-1.5">
                      <span className="text-[10px] tracking-[0.16em] text-muted uppercase">
                        Gift message
                      </span>
                      <textarea
                        value={gift.message}
                        onChange={(event) =>
                          setGift({ message: event.target.value })
                        }
                        rows={3}
                        maxLength={280}
                        placeholder="A short note for the gift card…"
                        className="w-full resize-none border border-slateborder bg-charcoal px-3 py-2 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-[11px] text-muted">
                      <input
                        type="checkbox"
                        checked={gift.wrapNote}
                        onChange={(event) =>
                          setGift({ wrapNote: event.target.checked })
                        }
                        className="accent-[#c69c4e]"
                      />
                      Include presentation wrap note
                    </label>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.18em] text-gold uppercase">
                  Before you reserve
                </p>
                {PURCHASE_ASSURANCES.map((item) => (
                  <div key={item.title}>
                    <p className="text-[11px] tracking-[0.12em] text-ivory uppercase">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </>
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
            onClick={() => void startCheckout()}
            disabled={items.length === 0 || isCheckingOut}
            className="w-full cursor-pointer bg-gold py-4 text-xs font-medium tracking-[0.24em] text-obsidian uppercase transition-colors hover:bg-goldhover disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isCheckingOut ? "Redirecting…" : "Proceed to Checkout"}
          </button>
          {checkoutError && (
            <p className="border border-gold/40 bg-charcoal px-4 py-3 text-center text-xs leading-relaxed text-ivory/90">
              {checkoutError}
            </p>
          )}
          <p className="text-center text-[10px] leading-relaxed tracking-wide text-muted">
            Secure checkout · Taxes calculated at payment · Duties may apply
            internationally
          </p>
        </div>
      </aside>
    </>
  );
}
