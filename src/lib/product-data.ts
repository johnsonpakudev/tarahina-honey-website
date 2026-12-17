export type GallerySlide = {
  id: string;
  label: string;
  title: string;
  caption: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Bottles remaining in this ocean-edition release */
  remaining: number;
  batchSize: number;
};

export type PackageOption = {
  id: string;
  name: string;
  detail: string;
  price: number;
  explanation: string;
};

export type AccordionItem = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const PRODUCT_EYEBROW = "Chatham Islands · Limited Ocean & Forest Release";
export const PRODUCT_NAME = "Tarahina Honey";
export const PRODUCT_TITLE = "Tarahina Honey (Deep-Sea Matured Reserve)";
export const PRODUCT_SUBTITLE =
  "Wildcrafted from the ancient Dracophyllum arboreum forests of the Chatham Islands (Rēkohu), sealed in natural beeswax, and shaped by the isolation of a Varroa-free island sanctuary.";
export const CURRENCY = "AUD";

/** Harvest release totals used for scarcity copy */
export const RELEASE = {
  name: "Autumn 2026 Deep-Sea Reserve",
  totalBottles: 120,
  remainingBottles: 47,
  closesLabel: "Release closes when the last bottle is reserved",
};

export const VALUE_STACK = [
  "Varroa-free Chatham Islands sanctuary",
  "Beeswax-sealed & ocean-aged at depth",
  "Presentation packaging with tracking & transit insurance",
] as const;

export const PROOF_POINTS = [
  {
    id: "waikato",
    eyebrow: "University of Waikato",
    title: "Bioactive profile above mainland clover",
    body: "Analyses show higher bioactive potential than standard white clover honey, with a distinct volcanic trace-mineral signature.",
  },
  {
    id: "producer",
    eyebrow: "Go Wild Apiary",
    title: "Kaai Silbery & Francesca Bonventre",
    body: "Produced entirely on-island. No outside honey enters the sanctuary—every batch is a direct expression of Rēkohu.",
  },
  {
    id: "ritual",
    eyebrow: "Opening ritual",
    title: "Score the wax. Lift the cork.",
    body: "Hand-dipped beeswax seals the bottle through immersion. Opening is part of the tasting—not packaging to discard.",
  },
] as const;

export const PURCHASE_ASSURANCES = [
  {
    title: "Shipping",
    body: "AU & NZ: 3–7 business days. International: 7–14 days with tracked courier. Duties may apply outside AU/NZ.",
  },
  {
    title: "Packaging",
    body: "Custom-fitted presentation box. Wax seal arrives intact; score the neck collar with a warm knife to open.",
  },
  {
    title: "Breakage & returns",
    body: "Transit insurance included. Damaged in transit: replacement within 14 days of delivery photo. Unopened returns within 14 days (buyer pays return shipping).",
  },
] as const;

export const productStory = {
  heading: "A Honey of Place",
  paragraphs: [
    "Harvested from the nectar of the endemic Tarahina tree (Dracophyllum arboreum)—a prehistoric “dragon-leaf” species found only on the Chatham Islands, ~800 km east of New Zealand’s South Island—this rare honey captures the pure, wildcrafted character of an ecosystem isolated for over 80 million years.",
    "Produced by Go Wild Apiary in a strictly Varroa-free, disease-free island sanctuary where no outside honey is permitted to enter, every batch is a direct expression of volcanic soils, peatland forests, and untouched coastal air. Whether matured beneath the sea in hand-dipped beeswax seals or crafted into freeze-dried culinary forms, it delivers an unmatched sense of place.",
  ],
};

export const gallerySlides: GallerySlide[] = [
  {
    id: "cod",
    label: "Cod",
    title: "Blue Cod",
    caption: "Blue Cod Edition",
    description:
      "Aged in the deep channels—clean, balanced, and crafted to pair with cured seafood.",
    image: "/assets/images/Cod.jpeg",
    imageAlt:
      "Beeswax-sealed Tarahina honey bottle on a dark seabed beside a Blue Cod in shafts of underwater light",
    remaining: 14,
    batchSize: 30,
  },
  {
    id: "cray",
    label: "Cray",
    title: "Crayfish",
    caption: "Crayfish Edition",
    description:
      "Deep-reef matured in rocky coastal waters—rich, structured, and sea-worn.",
    image: "/assets/images/Cray.jpeg",
    imageAlt:
      "Beeswax-sealed Tarahina honey bottle on a rocky seabed next to a red crayfish under god rays",
    remaining: 11,
    batchSize: 30,
  },
  {
    id: "kina",
    label: "Kina",
    title: "Kina",
    caption: "Kina Edition",
    description:
      "From urchin-grazed volcanic rock beds—bold, raw, and unmistakably oceanic.",
    image: "/assets/images/Kina.jpeg",
    imageAlt:
      "Beeswax-sealed Tarahina honey bottle underwater beside kina sea urchins on volcanic rock",
    remaining: 9,
    batchSize: 30,
  },
  {
    id: "paua",
    label: "Pāua",
    title: "Pāua",
    caption: "Pāua Edition",
    description:
      "Inspired by the iridescent coastal shelves of Rēkohu—luminous and mineral-kissed.",
    image: "/assets/images/Paua.jpeg",
    imageAlt:
      "Beeswax-sealed Tarahina honey bottle on dark sand next to an iridescent pāua shell underwater",
    remaining: 13,
    batchSize: 30,
  },
];

/** Bottle package (not the ocean edition artwork) */
export const packages: PackageOption[] = [
  {
    id: "single",
    name: "Single Bottle",
    detail: "250ml · Ocean-Sealed",
    price: 240,
    explanation:
      "One beeswax-sealed bottle from your chosen ocean edition—ready for the cellar or the table.",
  },
  {
    id: "pairing",
    name: "Collector's Pairing",
    detail: "Sealed + Open Corked",
    price: 460,
    explanation:
      "Save $20 vs two singles. Keep one wax-sealed for the ritual; open the corked companion for tasting and gifting side-by-side.",
  },
];

/** @deprecated Use `packages` — kept for any lingering imports during refactor */
export const editions = packages;

export const accordionItems: AccordionItem[] = [
  {
    id: "botanical",
    title: "Botanical Origin & Terroir",
    paragraphs: [
      "Botanical Name: Dracophyllum arboreum (Family: Ericaceae).",
      "Dracophyllum translates to “dragon-leaf,” referring to the tree’s sharp, grass-like foliage. It is a dominant canopy tree growing 4–18 m tall across the peatlands and upland forests of Chatham Island (Rēkohu), Rangiuria (Pitt Island), and Rangatira (South East Island), blooming throughout the year in dense spikes of small white flowers.",
    ],
  },
  {
    id: "science",
    title: "Science & Bioactivity",
    paragraphs: [
      "Unlike Mānuka honey (which relies on MGO for non-peroxide activity), Tarahina honey’s biological activity is driven by phenolic and flavonoid compounds alongside enzymatic hydrogen peroxide generated via glucose oxidase.",
      "University of Waikato analyses show higher bioactive potential than standard mainland white clover (Trifolium repens) honey, alongside a distinct volcanic trace-mineral profile.",
    ],
  },
  {
    id: "culinary",
    title: "Culinary Uses & Pairings",
    paragraphs: [
      "Also available in the Go Wild Freeze-Dried Tarahina Honey format—vacuum-sublimated (“cooked with cold”) without maltodextrin or heat degradation to lock in enzymes and vitamins as crisp, meringue-like chunks and culinary dust.",
    ],
    bullets: [
      "Savoury: Pair with cured or smoked blue cod, ceviche, seafood chowder, flaky sea salt, and crème fraîche.",
      "Sweet: Drizzle over aged cheeses, fold into walnut or vanilla ice cream, or serve over warm sourdough.",
    ],
  },
  {
    id: "origin",
    title: "Origin & Authenticity",
    paragraphs: [
      "Region: Chatham Islands (Rēkohu), New Zealand.",
      "Producer: Go Wild Apiary (Kaai Silbery & Francesca Bonventre).",
      "Biosecurity Note: Produced entirely on-island within a disease-free, Varroa-free sanctuary.",
    ],
  },
  {
    id: "opening",
    title: "Opening the Wax Seal",
    paragraphs: [
      "Score cleanly around the neck collar beneath the lip using a warm pairing knife. Lift the beeswax cap to reveal the natural wooden cork underneath.",
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    paragraphs: [
      "Dispatched in custom-fitted protective presentation packaging with tracking and transit insurance.",
      "AU & NZ typically 3–7 business days; international 7–14 days. Duties and taxes may apply on international orders.",
    ],
  },
];

export const processColumns = [
  {
    id: "immersion",
    number: "01",
    title: "The Immersion",
    copy: "Submerged in protective marine cages",
    image: "/assets/images/first.jpg",
    imageAlt:
      "Beeswax-sealed honey bottles zip-tied into a marine cage before immersion",
  },
  {
    id: "patina",
    number: "02",
    title: "The Patina",
    copy: "Natural ocean seal formed at depth",
    image: "/assets/images/middle.jpeg",
    imageAlt:
      "Close-up of ocean-formed patina across the beeswax seal and bottle shoulder",
  },
  {
    id: "reveal",
    number: "03",
    title: "The Reveal",
    copy: "Opened to glowing raw amber honey",
    image: "/assets/images/end.jpeg",
    imageAlt:
      "Patina-encrusted and corked bottles of deep-sea matured honey on a wooden pier",
  },
];

export function formatMoney(amount: number) {
  return `$${amount.toLocaleString()} ${CURRENCY}`;
}

export function skuId(oceanEditionId: string, packageId: string) {
  return `${oceanEditionId}-${packageId}`;
}

export function findOceanEdition(id: string) {
  return gallerySlides.find((slide) => slide.id === id) ?? gallerySlides[0];
}

export function findPackage(id: string) {
  return packages.find((option) => option.id === id) ?? packages[0];
}
