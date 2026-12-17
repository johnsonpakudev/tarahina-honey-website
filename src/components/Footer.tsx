const footerLinks = [
  { href: "#origin", label: "Origin" },
  { href: "#process", label: "Process" },
  { href: "#reserve", label: "Reserve" },
  { href: "#story", label: "Story" },
  { href: "#details", label: "Details" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-slateborder/60 bg-obsidian px-5 py-14 sm:px-6 md:px-12 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center space-y-6 text-center">
        <a
          href="#origin"
          className="font-serif text-2xl tracking-[0.3em] text-ivory"
        >
          ABYSSAL
        </a>
        <div className="h-px w-16 bg-gold/60" />
        <div className="flex flex-wrap justify-center gap-6 text-[11px] tracking-[0.22em] text-muted uppercase sm:gap-8">
          {footerLinks.map((link) => (
            <a
              key={`${link.href}-${link.label}`}
              href={link.href}
              className="transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="pt-2 text-[11px] tracking-wider text-muted/60">
          &copy; {new Date().getFullYear()} ABYSSAL · Tarahina Honey · Chatham
          Islands (Rēkohu)
        </p>
      </div>
    </footer>
  );
}
