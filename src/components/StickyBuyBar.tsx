"use client";

import { useEffect, useState } from "react";
import { useBag } from "@/context/BagContext";
import {
  PRODUCT_NAME,
  findOceanEdition,
  findPackage,
  formatMoney,
  skuId,
} from "@/lib/product-data";

export function StickyBuyBar() {
  const {
    addItem,
    isOpen,
    selectedOceanId,
    selectedPackageId,
  } = useBag();
  const [visible, setVisible] = useState(false);

  const ocean = findOceanEdition(selectedOceanId);
  const pkg = findPackage(selectedPackageId);

  useEffect(() => {
    const reserve = document.getElementById("reserve");
    if (!reserve) return;

    const update = () => {
      const rect = reserve.getBoundingClientRect();
      const pastReserve = rect.bottom < window.innerHeight * 0.55;
      setVisible(pastReserve && !isOpen);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slateborder bg-obsidian/95 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] tracking-[0.16em] text-gold uppercase">
            {ocean.caption}
          </p>
          <p className="truncate text-sm text-ivory">
            {pkg.name} · {formatMoney(pkg.price)}
          </p>
        </div>
        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={() =>
            addItem({
              skuId: skuId(ocean.id, pkg.id),
              oceanEditionId: ocean.id,
              oceanEdition: ocean.title,
              packageId: pkg.id,
              packageName: pkg.name,
              label: `${PRODUCT_NAME} — ${ocean.title} · ${pkg.name}`,
              price: pkg.price,
              image: ocean.image,
            })
          }
          className="shrink-0 cursor-pointer bg-gold px-4 py-3 text-[10px] font-medium tracking-[0.18em] text-obsidian uppercase transition-colors hover:bg-goldhover"
        >
          {pkg.id === "pairing" ? "Reserve Pairing" : "Reserve Bottle"}
        </button>
      </div>
    </div>
  );
}
