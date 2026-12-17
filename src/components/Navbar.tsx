"use client";

import { useEffect, useState } from "react";
import { useBag } from "@/context/BagContext";

const links = [
  { href: "#origin", label: "Origin", className: "hidden sm:inline-block" },
  { href: "#process", label: "Process", className: "hidden sm:inline-block" },
  { href: "#reserve", label: "Reserve", className: "" },
] as const;

export function Navbar() {
  const { openBag, totalQty } = useBag();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-obsidian/95 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-6 md:px-12">
        <a
          href="#origin"
          className="font-serif text-lg tracking-[0.28em] text-ivory transition-colors hover:text-gold sm:text-xl md:text-2xl"
        >
          ABYSSAL
        </a>

        <nav className="flex items-center gap-4 text-[10px] font-normal tracking-[0.22em] uppercase sm:gap-6 sm:text-[11px] md:gap-10 md:text-xs">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${link.className} text-ivory/80 transition-colors hover:text-gold`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={openBag}
            className="flex cursor-pointer items-center gap-1.5 py-2 text-ivory transition-colors hover:text-gold"
            aria-label={`Open bag, ${totalQty} items`}
          >
            <span>Bag</span>
            <span className="text-gold">({totalQty})</span>
          </button>
        </nav>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <div className="h-px w-full bg-gold/45" />
      </div>
    </header>
  );
}
