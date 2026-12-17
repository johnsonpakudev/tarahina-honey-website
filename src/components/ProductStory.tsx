"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { productStory } from "@/lib/product-data";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return { ref, inView };
}

function HighlightCard({
  index,
  title,
  body,
  reducedMotion,
}: {
  index: number;
  title: string;
  body: string;
  reducedMotion: boolean;
}) {
  const { ref, inView } = useInView<HTMLLIElement>();
  const [expanded, setExpanded] = useState(false);

  return (
    <li
      ref={ref}
      className={`border-t border-gold/40 pt-5 transition-all duration-700 ease-out ${
        reducedMotion || inView
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
      style={{
        transitionDelay: reducedMotion ? "0ms" : `${index * 90}ms`,
      }}
    >
      <button
        type="button"
        className="w-full cursor-pointer text-left md:cursor-default"
        onClick={() => setExpanded((open) => !open)}
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-3">
          <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
            {String(index + 1).padStart(2, "0")}
          </p>
          <span className="text-gold/80 md:hidden" aria-hidden="true">
            {expanded ? "−" : "+"}
          </span>
        </div>
        <h3 className="mt-3 font-serif text-xl tracking-wide text-ivory">
          {title}
        </h3>
        <p
          className={`mt-3 text-sm leading-relaxed font-light text-muted transition-all ${
            expanded ? "" : "line-clamp-2 md:line-clamp-none"
          }`}
        >
          {body}
        </p>
        <span className="mt-2 inline-block text-[10px] tracking-[0.18em] text-gold/80 uppercase md:hidden">
          {expanded ? "Show less" : "Read more"}
        </span>
      </button>
    </li>
  );
}

export function ProductStory() {
  const reducedMotion = usePrefersReducedMotion();
  const { ref: introRef, inView: introInView } = useInView<HTMLDivElement>();

  return (
    <section
      id="story"
      className="border-t border-slateborder/60 bg-obsidian px-5 py-20 sm:px-6 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-medium tracking-[0.26em] text-gold uppercase">
            Chatham Islands · Rēkohu
          </p>
          <h2 className="mt-4 font-serif text-3xl font-light tracking-tight text-ivory sm:text-4xl md:text-[2.75rem]">
            {productStory.heading}
          </h2>
          <p className="mt-4 text-[11px] tracking-[0.2em] text-muted uppercase">
            Rēkohu · ~800 km east of New Zealand’s South Island
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold" />
        </div>

        {/* A + light B: body + provenance image on desktop */}
        <div
          ref={introRef}
          className={`mt-12 grid items-center gap-10 transition-all duration-700 ease-out lg:mt-16 lg:grid-cols-12 lg:gap-14 ${
            reducedMotion || introInView
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div className="space-y-5 text-left lg:col-span-6 lg:max-w-none">
            {productStory.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-sm leading-relaxed font-light text-muted sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="relative -mx-5 aspect-[4/5] overflow-hidden border-y border-slateborder sm:mx-0 sm:border lg:col-span-6 lg:aspect-[5/6]">
            <Image
              src="/assets/images/middle.jpeg"
              alt="Ocean-formed patina on beeswax-sealed Tarahina honey"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-left sm:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent" />
            <p className="absolute right-4 bottom-4 left-4 text-[10px] tracking-[0.2em] text-ivory/80 uppercase">
              Provenance · Marine Patina
            </p>
          </div>
        </div>

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-10">
          {productStory.highlights.map((item, index) => (
            <HighlightCard
              key={item.title}
              index={index}
              title={item.title}
              body={item.body}
              reducedMotion={reducedMotion}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
