import Image from "next/image";
import { processColumns } from "@/lib/product-data";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-t border-slateborder/60 bg-obsidian px-5 py-20 sm:px-6 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center md:mb-20">
          <h2 className="font-serif text-2xl font-light tracking-[0.14em] text-ivory uppercase sm:text-3xl md:text-4xl lg:text-[2.75rem]">
            Provenance &amp; Process
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gold" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
          {processColumns.map((column) => (
            <article key={column.id} className="group">
              <div className="relative mb-6 aspect-[3/4] w-full overflow-hidden border border-slateborder bg-charcoal transition-colors duration-500 group-hover:border-gold/60">
                <Image
                  src={column.image}
                  alt={column.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/35 via-transparent to-transparent" />
              </div>

              <h3 className="font-serif text-lg tracking-[0.12em] text-ivory uppercase md:text-xl">
                {column.number} / {column.title}
              </h3>
              <div className="my-3 h-px w-full bg-gold/55" />
              <p className="text-sm leading-relaxed font-light text-muted">
                {column.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
