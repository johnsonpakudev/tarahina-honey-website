import { HeroMedia } from "@/components/HeroMedia";

export function Hero() {
  return (
    <section
      id="origin"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-abyss"
    >
      <div className="absolute inset-0">
        <HeroMedia className="h-full w-full object-cover object-[72%_center] [image-rendering:auto]" />
        {/* Keep text readable without crushing the bottle highlight */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/35 to-transparent sm:via-obsidian/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/25" />
      </div>

      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-t from-obsidian to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-16 sm:px-6 md:px-12">
        <div className="max-w-xl space-y-6 sm:space-y-7 lg:max-w-2xl">
          <p className="text-[10px] font-medium tracking-[0.28em] text-gold uppercase sm:text-[11px]">
            Single-Origin Marine Reserve
          </p>
          <h1 className="font-serif text-4xl leading-[1.04] font-light tracking-tight text-ivory sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.2rem]">
            Deep-Sea
            <br />
            Matured Honey
          </h1>
          <p className="max-w-md text-base leading-relaxed font-light tracking-wide text-muted md:text-lg">
            Ocean-aged in beeswax-sealed glass
          </p>
          <div className="pt-2 sm:pt-4">
            <a
              href="#reserve"
              className="inline-block border border-gold px-7 py-3.5 text-[10px] font-medium tracking-[0.24em] text-ivory uppercase transition-all duration-300 hover:bg-gold hover:text-obsidian sm:px-8 sm:py-4 sm:text-[11px]"
            >
              Explore the Harvest
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
