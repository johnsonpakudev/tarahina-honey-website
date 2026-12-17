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

export function ProductStory() {
  const reducedMotion = usePrefersReducedMotion();
  const { ref: introRef, inView: introInView } = useInView<HTMLDivElement>();

  return (
    <section
      id="story"
      className="border-t border-slateborder/60 bg-obsidian"
    >
      {/* Place header — Long Beach, Petre Bay, Rēkohu (CC BY-SA 4.0 · Johnragla) */}
      <div className="relative aspect-[21/9] min-h-[280px] overflow-hidden sm:min-h-[340px] md:aspect-[3/1]">
        <Image
          src="/assets/images/rekohu-long-beach.jpg"
          alt="Long Beach, Petre Bay looking north on the Chatham Islands (Rēkohu)"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/25" />

        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-7xl flex-col items-center px-5 pb-10 text-center sm:px-6 sm:pb-12 md:px-12">
          <p className="text-[11px] font-medium tracking-[0.26em] text-gold uppercase drop-shadow">
            Chatham Islands · Rēkohu
          </p>
          <h2 className="mt-4 font-serif text-3xl font-light tracking-tight text-ivory drop-shadow sm:text-4xl md:text-[2.75rem]">
            {productStory.heading}
          </h2>
          <p className="mt-4 text-[11px] tracking-[0.2em] text-ivory/80 uppercase drop-shadow">
            Rēkohu · ~800 km east of New Zealand’s South Island
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold" />
          <p className="mt-4 max-w-xl text-[10px] leading-relaxed tracking-wide text-ivory/55">
            Photo: Long Beach, Petre Bay · Johnragla ·{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Long_Beach,_Petre_Bay_looking_north.jpg"
              className="underline-offset-2 hover:text-gold hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              CC BY-SA 4.0
            </a>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:px-12 md:py-20">

        {/* A + light B: body + provenance image on desktop */}
        <div
          ref={introRef}
          className={`grid items-center gap-10 transition-all duration-700 ease-out lg:grid-cols-12 lg:gap-14 ${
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
              src="/assets/images/Bees.jpg"
              alt="Honeybees on comb with capped brood cells, pollen, and nectar"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-left sm:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent" />
            <p className="absolute right-4 bottom-4 left-4 text-[10px] tracking-[0.2em] text-ivory/80 uppercase">
              Provenance · Island Apiary
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
