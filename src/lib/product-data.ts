export type GallerySlide = {
  id: string;
  label: string;
  title: string;
  caption: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Edition = {
  id: string;
  name: string;
  detail: string;
  price: number;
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

export const productStory = {
  heading: "A Honey of Place",
  paragraphs: [
    "Harvested from the nectar of the endemic Tarahina tree (Dracophyllum arboreum)—a prehistoric “dragon-leaf” species found only on the Chatham Islands, ~800 km east of New Zealand’s South Island—this rare honey captures the pure, wildcrafted character of an ecosystem isolated for over 80 million years.",
    "Produced by Go Wild Apiary in a strictly Varroa-free, disease-free island sanctuary where no outside honey is permitted to enter, every batch is a direct expression of volcanic soils, peatland forests, and untouched coastal air. Whether matured beneath the sea in hand-dipped beeswax seals or crafted into freeze-dried culinary forms, it delivers an unmatched sense of place.",
  ],
  highlights: [
    {
      title: "Endemic Floral Source",
      body: "Sourced from Dracophyllum arboreum (Chatham Island grass tree / tarahinau), a native canopy tree found nowhere else on Earth.",
    },
    {
      title: "Varroa-Free Sanctuary",
      body: "Harvested from healthy island bees in a biosecure, disease-free environment—strictly no imported honey allowed on the islands.",
    },
    {
      title: "Verified Bioactive Profile",
      body: "Independently studied by the University of Waikato for its rich phenolic and flavonoid content, radical-scavenging antioxidant capacity, and natural hydrogen-peroxide enzymatic activity (distinct from Mānuka MGO pathways).",
    },
    {
      title: "Elemental Provenance",
      body: "Distinct trace-mineral fingerprint derived from the volcanic soils and endemic foliage of Rēkohu, providing an analytical signature of geographical origin.",
    },
    {
      title: "Artisan & Chef-Led",
      body: "Pioneered by chef and apiarist Kaai Silbery (Tainui, Ngāti Kahungunu, Ngāti Rākaipaaka) alongside Francesca Bonventre.",
    },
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
  },
];

export const editions: Edition[] = [
  {
    id: "single",
    name: "Single Bottle",
    detail: "250ml · Ocean-Sealed · $240 AUD",
    price: 240,
  },
  {
    id: "pairing",
    name: "Collector's Pairing",
    detail: "Sealed + Open Corked · $460 AUD",
    price: 460,
  },
];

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
