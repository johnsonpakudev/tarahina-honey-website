"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useBag } from "@/context/BagContext";
import {
  PRODUCT_EYEBROW,
  PRODUCT_NAME,
  PRODUCT_SUBTITLE,
  PRODUCT_TITLE,
  editions,
  formatMoney,
  gallerySlides,
} from "@/lib/product-data";

export function ProductReserve() {
  const { addItem } = useBag();
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedEditionId, setSelectedEditionId] = useState(editions[0].id);

  const slideCount = gallerySlides.length;
  const selectedEdition =
    editions.find((edition) => edition.id === selectedEditionId) ?? editions[0];
  const slide = gallerySlides[activeSlide];

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      const panel = panelRef.current;
      if (!el || !panel) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - panel.offsetHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const index = Math.min(
        slideCount - 1,
        Math.floor(progress * slideCount + 0.001),
      );
      setActiveSlide(index);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [slideCount]);

  const scrollToSlide = (index: number) => {
    const el = sectionRef.current;
    const panel = panelRef.current;
    if (!el || !panel) return;

    const scrollable = Math.max(el.offsetHeight - panel.offsetHeight, 1);
    const target =
      el.offsetTop + (scrollable * (index + 0.5)) / Math.max(slideCount, 1);

    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      id="reserve"
      ref={sectionRef}
      className="relative z-10 border-t border-slateborder/60 bg-abyss"
      style={{
        height: `calc(${slideCount} * (100svh - var(--nav-h)))`,
      }}
    >
      <div
        ref={panelRef}
        className="sticky top-[var(--nav-h)] isolate z-10 h-[calc(100svh-var(--nav-h))] w-full overflow-hidden"
      >
        <div className="absolute inset-0">
          {gallerySlides.map((item, index) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={index !== activeSlide}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-[68%_center] sm:object-[72%_center]"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/88 via-obsidian/45 to-transparent sm:via-obsidian/35 lg:from-obsidian/80 lg:via-obsidian/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-obsidian/25" />
        </div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-5 pb-5 sm:px-6 sm:pb-6 md:px-12 lg:justify-center lg:pb-10">
          <div className="flex max-h-full w-full max-w-xl flex-col gap-4 overflow-y-auto overscroll-contain sm:gap-5 lg:max-w-lg xl:max-w-xl">
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-[10px] font-medium tracking-[0.22em] text-gold uppercase sm:text-[11px]">
                  {PRODUCT_EYEBROW}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-light text-ivory sm:text-4xl md:text-5xl">
                  {PRODUCT_NAME}
                </h2>
                <p className="mt-1 font-serif text-lg leading-snug text-ivory/85 sm:text-xl">
                  Deep-Sea Matured Reserve
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed font-light text-muted sm:line-clamp-4">
                  {PRODUCT_SUBTITLE}
                </p>
                <a
                  href="#story"
                  className="mt-3 inline-block text-[10px] tracking-[0.2em] text-gold/90 uppercase transition-colors hover:text-gold"
                >
                  Read the story of place →
                </a>
              </div>

              <div className="space-y-1.5 border-t border-slateborder/70 pt-3 sm:pt-4">
                <p className="text-[10px] tracking-[0.2em] text-gold/90 uppercase">
                  {slide.caption} · {slide.title}
                </p>
                <p className="line-clamp-2 text-sm leading-relaxed font-light text-ivory/85 sm:line-clamp-3">
                  {slide.description}
                </p>
                <p className="pt-1 text-sm tracking-wider text-ivory/90 sm:text-base">
                  {formatMoney(selectedEdition.price)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {editions.map((edition) => {
                const active = edition.id === selectedEditionId;
                return (
                  <button
                    key={edition.id}
                    type="button"
                    onClick={() => setSelectedEditionId(edition.id)}
                    className={`cursor-pointer border px-3 py-3 text-left transition-all backdrop-blur-sm ${
                      active
                        ? "border-gold bg-charcoal/90"
                        : "border-slateborder bg-obsidian/55 hover:border-gold/60"
                    }`}
                    aria-pressed={active}
                  >
                    <div className="text-[10px] font-medium tracking-[0.14em] text-ivory uppercase sm:text-xs">
                      {edition.name}
                    </div>
                    <div className="mt-1 text-[10px] text-muted sm:text-[11px]">
                      {edition.detail}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                addItem({
                  editionId: selectedEdition.id,
                  edition: `${PRODUCT_TITLE} — ${selectedEdition.name} · ${slide.title}`,
                  price: selectedEdition.price,
                })
              }
              className="w-full cursor-pointer bg-gold py-3.5 text-[11px] font-medium tracking-[0.26em] text-obsidian uppercase transition-colors duration-300 hover:bg-goldhover sm:py-4 sm:text-xs"
            >
              Add to Bag
            </button>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {gallerySlides.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSlide(index)}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                        index === activeSlide
                          ? "w-8 bg-gold"
                          : "w-1.5 bg-ivory/30 hover:bg-ivory/55"
                      }`}
                      aria-label={`Go to ${item.title}`}
                      aria-current={index === activeSlide}
                    />
                  ))}
                </div>
                <p className="text-[10px] tracking-[0.2em] text-muted uppercase">
                  {String(activeSlide + 1).padStart(2, "0")} /{" "}
                  {String(slideCount).padStart(2, "0")}
                </p>
              </div>

              <div className="hidden grid-cols-4 gap-2 sm:grid sm:max-w-md">
                {gallerySlides.map((thumb, index) => {
                  const active = index === activeSlide;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => scrollToSlide(index)}
                      className={`relative aspect-[4/3] cursor-pointer overflow-hidden border transition-all duration-300 ${
                        active
                          ? "border-gold"
                          : "border-slateborder/80 hover:border-gold/70"
                      }`}
                      aria-label={`Show ${thumb.title}`}
                      aria-pressed={active}
                    >
                      <Image
                        src={thumb.image}
                        alt=""
                        fill
                        sizes="120px"
                        className="object-cover object-[68%_center]"
                      />
                      <div
                        className={`absolute inset-0 bg-obsidian/40 ${
                          active ? "opacity-10" : "opacity-45"
                        }`}
                      />
                      <span
                        className={`absolute inset-x-0 bottom-1 text-center text-[8px] tracking-[0.12em] uppercase ${
                          active ? "text-ivory" : "text-muted"
                        }`}
                      >
                        {thumb.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
