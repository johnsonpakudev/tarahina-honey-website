"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent,
} from "react";
import { useBag } from "@/context/BagContext";
import {
  PRODUCT_EYEBROW,
  PRODUCT_NAME,
  PRODUCT_SUBTITLE,
  RELEASE,
  formatMoney,
  gallerySlides,
  packages,
  skuId,
} from "@/lib/product-data";

const LG_QUERY = "(min-width: 1024px)";

function useIsDesktopSticky() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(LG_QUERY);
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

export function ProductReserve() {
  const {
    addItem,
    selectedOceanId,
    selectedPackageId,
    setSelectedOceanId,
    setSelectedPackageId,
  } = useBag();
  const isDesktopSticky = useIsDesktopSticky();
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const slideCount = gallerySlides.length;
  const selectedPackage =
    packages.find((option) => option.id === selectedPackageId) ?? packages[0];
  const slide = gallerySlides[activeSlide] ?? gallerySlides[0];

  const goToSlide = useCallback(
    (index: number, scrollDesktop = true) => {
      const next = Math.min(slideCount - 1, Math.max(0, index));
      setActiveSlide(next);

      if (!isDesktopSticky || !scrollDesktop) return;

      const el = sectionRef.current;
      const panel = panelRef.current;
      if (!el || !panel) return;

      const scrollable = Math.max(el.offsetHeight - panel.offsetHeight, 1);
      const target =
        el.offsetTop + (scrollable * (next + 0.5)) / Math.max(slideCount, 1);
      window.scrollTo({ top: target, behavior: "smooth" });
    },
    [isDesktopSticky, slideCount],
  );

  useEffect(() => {
    if (!isDesktopSticky) return;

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
  }, [isDesktopSticky, slideCount]);

  useEffect(() => {
    const next = gallerySlides[activeSlide];
    if (next && next.id !== selectedOceanId) {
      setSelectedOceanId(next.id);
    }
  }, [activeSlide, selectedOceanId, setSelectedOceanId]);

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (window.matchMedia(LG_QUERY).matches || touchStartX.current == null) {
      touchStartX.current = null;
      return;
    }
    const endX = event.changedTouches[0]?.clientX;
    if (endX == null) return;

    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;

    if (delta < 0) goToSlide(activeSlide + 1, false);
    else goToSlide(activeSlide - 1, false);
  };

  const addCurrentToBag = () => {
    addItem({
      skuId: skuId(slide.id, selectedPackage.id),
      oceanEditionId: slide.id,
      oceanEdition: slide.title,
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      label: `${PRODUCT_NAME} — ${slide.title} · ${selectedPackage.name}`,
      price: selectedPackage.price,
      image: slide.image,
    });
  };

  return (
    <section
      id="reserve"
      ref={sectionRef}
      className="reserve-section relative z-10 border-t border-slateborder/60 bg-abyss"
      style={{ "--reserve-slides": slideCount } as CSSProperties}
    >
      <div
        ref={panelRef}
        className="reserve-panel isolate z-10 w-full overflow-hidden"
      >
        <div
          className="absolute inset-0 touch-pan-y"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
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
                draggable={false}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/50 to-transparent sm:via-obsidian/35 lg:from-obsidian/80 lg:via-obsidian/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-obsidian/30 lg:from-obsidian/75 lg:via-transparent lg:to-obsidian/25" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[inherit] w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 sm:px-6 sm:pb-6 md:px-12 lg:h-full lg:justify-center lg:pb-10 lg:pt-0">
          <div className="flex w-full max-w-xl flex-col gap-3 sm:gap-4 lg:max-h-full lg:max-w-lg lg:gap-5 lg:overflow-y-auto lg:overscroll-contain xl:max-w-xl">
            <div className="space-y-2.5 sm:space-y-3 lg:space-y-4">
              <div>
                <p className="text-[10px] font-medium tracking-[0.22em] text-gold uppercase sm:text-[11px]">
                  {PRODUCT_EYEBROW}
                </p>
                <h2 className="mt-1.5 font-serif text-[1.85rem] leading-tight font-light text-ivory sm:mt-2 sm:text-4xl md:text-5xl">
                  {PRODUCT_NAME}
                </h2>
                <p className="mt-1 font-serif text-base leading-snug text-ivory/85 sm:text-xl">
                  Deep-Sea Matured Reserve
                </p>
                <p className="mt-2 hidden text-sm leading-relaxed font-light text-muted sm:mt-3 sm:line-clamp-3 sm:block lg:line-clamp-4">
                  {PRODUCT_SUBTITLE}
                </p>
                <a
                  href="#story"
                  className="mt-2 hidden text-[10px] tracking-[0.2em] text-gold/90 uppercase transition-colors hover:text-gold sm:mt-3 sm:inline-block"
                >
                  Read the story of place →
                </a>
              </div>

              <p className="border-t border-slateborder/70 pt-2.5 text-[10px] tracking-[0.14em] text-gold/90 uppercase sm:pt-3 sm:text-[11px]">
                {RELEASE.remainingBottles} of {RELEASE.totalBottles} bottles
                left
              </p>

              <div className="space-y-1">
                <p className="text-[10px] tracking-[0.2em] text-gold/90 uppercase">
                  {slide.caption} · {slide.title}
                </p>
                <p className="line-clamp-2 text-sm leading-relaxed font-light text-ivory/85">
                  {slide.description}
                </p>
                <p className="pt-0.5 text-sm tracking-wider text-ivory/90 sm:pt-1 sm:text-base">
                  {formatMoney(selectedPackage.price)}
                </p>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-0.5 lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {gallerySlides.map((item, index) => {
                const active = index === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSlide(index, false)}
                    className={`shrink-0 cursor-pointer border px-3 py-2 text-[10px] tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? "border-gold bg-charcoal/90 text-ivory"
                        : "border-slateborder bg-obsidian/55 text-muted hover:border-gold/60 hover:text-ivory"
                    }`}
                    aria-pressed={active}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {packages.map((option) => {
                const active = option.id === selectedPackageId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedPackageId(option.id)}
                    className={`cursor-pointer border px-3 py-2.5 text-left transition-all backdrop-blur-sm sm:py-3 ${
                      active
                        ? "border-gold bg-charcoal/90"
                        : "border-slateborder bg-obsidian/55 hover:border-gold/60"
                    }`}
                    aria-pressed={active}
                  >
                    <div className="text-[10px] font-medium tracking-[0.14em] text-ivory uppercase sm:text-xs">
                      {option.name}
                    </div>
                    <div className="mt-1 text-[10px] text-muted sm:text-[11px]">
                      {option.detail}
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] leading-relaxed font-light text-muted">
              {selectedPackage.explanation}
            </p>

            <button
              type="button"
              onClick={addCurrentToBag}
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
                      onClick={() => goToSlide(index)}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                        index === activeSlide
                          ? "w-8 bg-gold"
                          : "w-1.5 bg-ivory/30 hover:bg-ivory/55"
                      }`}
                      aria-label={`Go to ${item.title}`}
                      aria-current={index === activeSlide ? true : undefined}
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
                      onClick={() => goToSlide(index)}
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
