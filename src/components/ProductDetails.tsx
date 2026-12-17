"use client";

import { useState } from "react";
import { accordionItems } from "@/lib/product-data";

export function ProductDetails() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    accordionItems[0]?.id ?? null,
  );

  const toggleAccordion = (id: string) => {
    setOpenAccordion((current) => (current === id ? null : id));
  };

  return (
    <section
      id="details"
      className="border-t border-slateborder/60 bg-abyss px-5 py-16 sm:px-6 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-2 text-center text-[11px] tracking-[0.22em] text-gold uppercase">
          Provenance Notes
        </p>
        <h2 className="mb-8 text-center font-serif text-3xl font-light text-ivory sm:text-4xl">
          Product Details
        </h2>

        <div className="divide-y divide-slateborder border-t border-b border-slateborder">
          {accordionItems.map((item) => {
            const open = openAccordion === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  className="group flex w-full cursor-pointer items-center justify-between py-5 text-left"
                  aria-expanded={open}
                >
                  <span className="text-[11px] tracking-[0.22em] text-ivory uppercase transition-colors group-hover:text-gold">
                    {item.title}
                  </span>
                  <span
                    className={`text-lg leading-none font-light text-gold transition-transform duration-300 ${
                      open ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    open
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 pb-5">
                      {item.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 40)}
                          className="text-sm leading-relaxed font-light text-muted"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="space-y-2 pt-1">
                          {item.bullets.map((bullet) => (
                            <li
                              key={bullet.slice(0, 40)}
                              className="flex gap-3 text-sm leading-relaxed font-light text-muted"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
