/**
 * Every word on the site lives here.
 *
 * Anything in [square brackets] is a placeholder that has not been confirmed
 * by a test or a decision. It renders as a dashed "to be confirmed" token so it
 * can never be mistaken for a real claim. Replace the bracket with the real
 * value and the token disappears automatically.
 *
 * House rule from the content brief: never show a figure or certificate we do
 * not hold.
 */

export const site = {
  name: "Resydue",
  // Overridden for preview builds (e.g. GitHub Pages) via NEXT_PUBLIC_SITE_URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.resydue.com").replace(/\/$/, ""),
  tagline: "What's left, made to hold.",
  contact: {
    // Which of the two catalogue numbers is on WhatsApp is still to be confirmed.
    whatsapp: "[number]",
    email: "[address]",
    phones: ["+91 78999 33077", "+91 95793 21340"],
    location: "Karnataka, India",
    regions: "restaurants, cafés, bakeries and cloud kitchens across India, and buyers abroad",
  },
  company: {
    legalName: "Skyharbour Impex Private Limited",
    gstin: "29ABLCS2303K1Z4",
    iec: "ABLCS2303K",
  },
} as const;

/** "+91 78999 33077" → "tel:+917899933077" */
export const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

export const nav = [
  { href: "/products", label: "Range" },
  { href: "/coating", label: "The coating" },
  { href: "/standard", label: "Standard" },
  { href: "/for-owners", label: "For owners" },
  { href: "/story", label: "Story" },
] as const;

export const footerNav = [
  {
    title: "Packaging",
    links: [
      { href: "/products", label: "The range" },
      { href: "/coating", label: "The bio-based coating" },
      { href: "/standard", label: "The Resydue Standard" },
      { href: "/samples", label: "Free samples" },
    ],
  },
  {
    title: "Resydue",
    links: [
      { href: "/for-owners", label: "For owners" },
      { href: "/story", label: "Our story" },
      { href: "/journal", label: "Journal" },
      { href: "/faq", label: "FAQ" },
    ],
  },
] as const;

export type Status = "Available" | "In development" | "[Status]" | "[Available / In development]";

export type Product = {
  slug: string;
  name: string;
  short: string; // home-page one-liner
  forWhat: string; // products-page use line
  status: Status;
  image: string;
  imageAlt: string;
  homeSpecs: string[];
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "bowl",
    name: "Resydue Bowl",
    short: "For soups, curries and noodles. Holds hot food, hands cool.",
    forWhat: "Soups, curries, noodles and rice bowls.",
    status: "Available",
    image: "/images/bowls-stacked-salad.jpg",
    imageAlt: "Resydue bowls stacked beside an open bowl of salad with a fitted lid",
    homeSpecs: ["Made from sugarcane bagasse", "Holds [X]°C food for [X] hours", "Sizes: 250 to 1,000 ml, with lids"],
    specs: [
      { label: "Material", value: "Sugarcane bagasse" },
      { label: "Sizes", value: "250 / 350 / 500 / 750 / 1,000 ml" },
      { label: "Dip bowls", value: "60 ml and 120 ml" },
      { label: "Lid", value: "Included with every bowl" },
      { label: "Heat tolerance", value: "Up to [X]°C" },
      { label: "Microwave safe", value: "[yes / no]" },
      { label: "Lid fit", value: "[snap / press]" },
    ],
  },
  {
    slug: "box",
    name: "Resydue Box",
    short: "For burgers, biryani and meal boxes. Rides well, stacks tight.",
    forWhat: "Burgers, wraps, biryani and meal boxes.",
    status: "Available",
    image: "/images/clamshell-open-meal.jpg",
    imageAlt: "Open three-compartment Resydue box holding sandwiches, fries and falafel",
    homeSpecs: ["Tested for [X] minutes in transit", "Single, 2 or 3 compartments"],
    specs: [
      { label: "Material", value: "Sugarcane bagasse" },
      { label: "Sizes", value: "6″ × 6″ to 10″ × 6″, 400 to 1,500 ml" },
      { label: "Compartments", value: "Single, 2 or 3" },
      { label: "Grease resistance", value: "[rating]" },
      { label: "Transit test", value: "[X] minutes, [result]" },
    ],
  },
  {
    slug: "cup",
    name: "Resydue Cup and Lid",
    short: "For hot drinks and cold. A lid that actually fits.",
    forWhat: "Hot and cold drinks.",
    status: "[Available / In development]",
    image: "/images/cup-in-hand.jpg",
    imageAlt: "A hand holding a plain white Resydue cup",
    homeSpecs: ["Lining: no plastic", "Bagasse lids for 200, 250 and 350 ml cups"],
    specs: [
      { label: "Hot hold time", value: "[X] minutes" },
      { label: "Lid", value: "Sipper lid, or flat lid with straw slot" },
      { label: "Lid sizes", value: "73, 80 and 90 mm (200, 250 and 350 ml cups)" },
      { label: "Cup sizes", value: "[list]" },
    ],
  },
  {
    slug: "tray",
    name: "Resydue Tray",
    short: "For thalis, combos and corporate meals. A compartment for every dish.",
    forWhat: "Thalis, combos, corporate meals and school lunches.",
    status: "Available",
    image: "/images/tray-held-curry-rice.jpg",
    imageAlt: "A compartment tray of curry, rice and salad held over a stack of Resydue trays",
    homeSpecs: ["3, 4, 5 or 8 compartments, with lids"],
    specs: [
      { label: "Material", value: "Sugarcane bagasse" },
      { label: "Compartments", value: "3, 4, 5 or 8, with lids" },
      { label: "Capacity", value: "750 to 1,080 ml" },
      { label: "School tray", value: "5 compartments, no lid" },
      { label: "Stackable", value: "[yes / no]" },
    ],
  },
];

export const home = {
  meta: {
    title: "Resydue | Plastic-free food packaging, made with Bio based coating",
    description:
      "Bowls, boxes and cups made from biodegradable substances with no plastic lining. Built for hot, oily, busy kitchens. Try free samples.",
  },
  hero: {
    eyebrow: "Plastic-free food packaging",
    title: ["What's", "left,", "made", "to", "hold."],
    body: "Resydue turns virgin paper into food packaging that carries hot, saucy, real-world meals. No plastic lining. Just a clear way back to the soil.",
    primary: { label: "Get free samples", href: "/samples" },
    secondary: { label: "Meet the range", href: "/products" },
  },
  lining: {
    eyebrow: "01 — The problem",
    title: "The lining is where plastic hides",
    body: "A box can look like paper and still carry a thin plastic skin to keep sauce in. That skin is what makes packaging hard to compost. Resydue was built to do the same job without it.",
  },
  worstDay: {
    eyebrow: "02 — The test",
    title: "Built for the worst day, not the demo",
    body: "Friday rush. Rain. A 40-minute ride. A tray of oily noodles at 90 degrees. We test for the day your packaging has to prove itself, and we publish what we find.",
  },
  range: {
    eyebrow: "03 — The range",
    title: "The range",
    cta: { label: "See all products", href: "/products" },
  },
  standard: {
    eyebrow: "04 — The rule",
    title: "One standard, three promises",
    body: "Every Resydue pack must answer three questions in a single line: what is it made of, how does it perform, and where does it go next? If we cannot answer all three with proof, it does not ship.",
    lines: [
      { k: "Made of", q: "What is it made of?" },
      { k: "Performs", q: "How does it perform?" },
      { k: "Goes next", q: "Where does it go next?" },
    ],
    cta: { label: "Read the Resydue Standard", href: "/standard" },
  },
  breakIt: {
    title: "Try to break it",
    body: "We will send you sample packs, free. Fill them, shake them, stack them, send them out for delivery. Tell us what fails.",
    cta: { label: "Get free samples", href: "/samples" },
  },
};

export const productsPage = {
  meta: {
    title: "Resydue range",
    // Brief reads "made from [crop residue]". Placeholder kept out of the search snippet until confirmed.
    description:
      "The full Resydue catalogue: sugarcane bagasse bowls, clamshells, meal trays and plates, kraft paper tubs, cake boxes, plant-based straws and cutlery. Codes, sizes and pack quantities.",
  },
  title: "Packaging with a day job.",
  body: "Each pack in the Resydue range does one thing well: carries food from your kitchen to your customer, without drama. Browse by what you serve.",
  custom: {
    title: "Your brand, on every box.",
    body: "Custom print on kraft tubs, and custom stickers or sleeves on anything in the bagasse range. Our in-house design team prepares the artwork, and you approve it before we produce.",
    terms: "Fixed minimums for custom runs: [X] units. Lead time: [X] weeks.",
    steps: [
      { k: "Design", v: "Our in-house designers develop the look of your pack." },
      { k: "Die line", v: "Our customisation team sets up the die line for your tub size." },
      { k: "Artwork", v: "We prepare print-ready artwork. You approve it before production." },
      { k: "Order", v: "Custom print at fixed minimums, confirmed with your quotation." },
    ],
    extras: [
      { k: "Stickers", v: "Custom-printed labels for lids and boxes: your logo, a seal, or a menu marker." },
      { k: "Sleeves", v: "Printed sleeves that wrap boxes and containers, giving your brand a full surface without a custom mould." },
    ],
    primary: { label: "Request a custom quote", href: "/samples?intent=custom" },
    secondary: { label: "Get free samples", href: "/samples" },
  },
};

export const coatingPage = {
  meta: {
    title: "What Resydue is made of | The coating story",
    description:
      "What goes into a Resydue pack, and what never does: no plastic lining and no PFAS. The bio-based coating, explained.",
  },
  eyebrow: "The bio-based coating",
  title: "A pack you can trace back to a field.",
  body: "Most packaging pages stop at “plant-based.” We would rather show you the field.",
  notIn: {
    title: "What is not in it",
    items: ["No plastic lining", "No PFAS"],
  },
  layers: [
    { name: "Food", note: "Hot, oily, saucy. The real thing." },
    { name: "Bio-based coating", note: "Keeps sauce in. [coating material]" },
    { name: "Paper fibre", note: "The structure: kraft paperboard. [fibre source]" },
  ],
};

export const standardPage = {
  meta: {
    title: "The Resydue Standard | Test results and certificates",
    description:
      "Heat, leak, grease and compost results for every Resydue pack, with downloadable reports.",
  },
  title: "If we say it, we can show it.",
  body: "The Resydue Standard is the rule we hold ourselves to. Every claim on this website links to a test or a certificate. If it does not, it does not belong here.",
  promise: {
    title: "The three-line promise",
    items: [
      { k: "Material", v: "We name the fibre and everything else in the pack." },
      { k: "Performance", v: "We give hold times, temperatures and leak rates." },
      { k: "End of life", v: "We say where it goes, how long it takes and under what conditions." },
    ],
  },
  documents: {
    title: "Documents",
    items: [
      { name: "Food-contact safety report", type: "PDF", href: null },
      { name: "Heat and leak report", type: "PDF", href: null },
      { name: "Spec sheets for each product", type: "PDF", href: null },
    ],
  },
  yourTurn: {
    title: "Your turn",
    body: "Do not take our word for it. Order samples and run your own worst-case Friday.",
  },
};

export const ownersPage = {
  meta: {
    title: "Resydue for cafés, restaurants and cloud kitchens",
    description:
      "Fewer leaks, fewer complaints and packaging your customers will notice for the right reasons.",
  },
  title: "Your food deserves a better ride.",
  body: "You spend hours getting the dish right. Then it spends 40 minutes in a bag. Resydue is built for that journey.",
  leaks: {
    title: "Leaks cost more than the box",
    body: "One soggy delivery can mean a refund, a bad review and a customer who never comes back. A pack that holds is the cheapest thing you can fix.",
  },
  asks: {
    title: "What owners ask us first",
    items: [
      { q: "Will it leak?", a: "Tested for [X] hours at [X]°C and [X] minutes of transit." },
      { q: "What will it cost?", a: "About [X] per pack at [X] units. We will compare it with your current pack on a call." },
      { q: "Will customers care?", a: "Plastic-free is a reason to order again. Your logo goes on the pack." },
      {
        q: "Is it hard to order?",
        a: "Send us the product codes and quantities you need. We reply with a quotation covering sizes, pack and carton quantities, price and lead time. Minimum [X] units, delivery in [X] days.",
      },
    ],
  },
};

export const storyPage = {
  meta: {
    title: "About Resydue | Why we turn crop leftovers into packaging",
    description: "Meet the team behind Resydue and the idea that started in a field.",
  },
  title: "It started with a field fire.",
  body: "[Founder name] watched [crop residue] burn at [place]. Down the road, a café owner was throwing away leaking boxes. Two problems, one fix. That was the beginning of Resydue.",
  beliefs: {
    title: "What we believe",
    items: [
      "Packaging should earn its place in a kitchen, not just on a label.",
      "A claim without a test is just a slogan.",
      "Small kitchens deserve the same quality as big chains.",
    ],
  },
  team: {
    title: "The team",
    people: [
      { role: "Founder", name: "[Name]" },
      { role: "Process lead", name: "[Name]" },
      { role: "Materials lead", name: "[Name]" },
    ],
    based:
      "Based in Karnataka, India, serving restaurants, cafés, bakeries and cloud kitchens across India, and buyers abroad. Resydue is a brand of Skyharbour Impex Private Limited.",
  },
  goal: {
    title: "Where we are going",
    body: "[X] tonnes of crop residue turned into packaging by [year].",
  },
};

export const journalPage = {
  meta: {
    title: "Journal | Short reads for busy kitchens",
    description:
      "Plain-spoken pieces on packaging, delivery and what is actually in the box. Each takes under five minutes.",
  },
  title: "Short reads for busy kitchens.",
  body: "Plain-spoken pieces on packaging, delivery and what is actually in the box. Each takes under five minutes.",
  articles: [
    { title: "Why paper cups and boxes often hide a plastic skin, and how to check yours", tag: "What's in the box" },
    { title: "Hot food, cold truth: how heat affects different packaging materials", tag: "Heat" },
    { title: "What “compostable” means, and the three questions to ask any supplier", tag: "End of life" },
  ],
  newsletter: {
    title: "Newsletter",
    body: "One email a month. A packaging tip, a kitchen story and a new test result. Nothing else.",
    cta: "Join the newsletter",
  },
};

export const faqPage = {
  meta: {
    title: "Resydue FAQ | Heat, cost, compost and ordering",
    description: "Quick answers on how Resydue packs handle heat, leaks, compost, price and orders.",
  },
  title: "Straight answers.",
  groups: [
    {
      title: "Heat and leaks",
      items: [
        { q: "Will it leak?", a: "Tested for [X] hours at [X]°C and [X] minutes of transit. Every result is published in the Resydue Standard." },
        { q: "How hot can the food be?", a: "The Resydue Bowl holds food up to [X]°C. Each product's heat tolerance is listed on its spec sheet." },
        { q: "Is it microwave safe?", a: "[yes / no]. We will confirm per product on the spec sheet." },
      ],
    },
    {
      title: "Materials and compost",
      items: [
        { q: "Is there plastic in it?", a: "No plastic lining. The coating that keeps sauce in is bio-based." },
        { q: "Does it contain PFAS?", a: "No PFAS." },
        { q: "Where does it go after use?", a: "[End-of-life route], in [X] [weeks], under [conditions]. We only state what we can prove." },
        {
          q: "What is it made of?",
          a: "Four plant-based materials: sugarcane bagasse for bowls, boxes, trays and plates; kraft paperboard with a bio-based coating for tubs, plus paper cake boxes; coconut leaves, or tapioca and rice starch, for straws; and natural fibre, or rice and wheat flour, for cutlery.",
        },
        { q: "What is bagasse?", a: "The fibre left behind when sugarcane is crushed for juice and sugar. It is pulped and moulded under heat and pressure into plates, bowls and boxes." },
        { q: "Do the edible spoons contain allergens?", a: "Yes. They are made from rice and wheat flour and contain wheat (gluten)." },
      ],
    },
    {
      title: "Price and ordering",
      items: [
        { q: "What will it cost?", a: "About [X] per pack at [X] units. We will compare it with your current pack on a call." },
        {
          q: "How do I order?",
          a: "Send us the product codes and quantities you need. Every item in the catalogue has a code. We reply with a quotation covering sizes, pack and carton quantities, price and lead time.",
        },
        { q: "What is the minimum order?", a: "Minimum [X] units, delivery in [X] days." },
        {
          q: "Not sure which sizes you need?",
          a: "Tell us your dishes and portion sizes, and we will recommend the right plates, bowls and boxes for each.",
        },
        {
          q: "Can I put my logo on it?",
          a: "Yes. Kraft tubs can be custom printed, and anything in the bagasse range can carry custom stickers or sleeves. Our in-house team prepares the artwork and you approve it before we produce. Minimum for custom runs: [X] units. Lead time: [X] weeks.",
        },
        {
          q: "Do you ship outside India?",
          a: "Yes. Resydue is a brand of Skyharbour Impex Private Limited, an Indian import–export company registered with the Directorate General of Foreign Trade. Export shipments travel with a commercial invoice, packing list and certificate of origin. Food-contact requirements differ by market, so we confirm the documents your market needs before we confirm your order.",
        },
        { q: "Can I try before I buy?", a: "Yes. Tell us what you serve and we will send [10] packs that suit your menu, free." },
      ],
    },
  ],
};

export const samplesPage = {
  meta: {
    title: "Get free Resydue samples | Try to break them",
    description: "Request free plant-fibre food packs and test them on your real menu.",
  },
  title: "Try to break it.",
  body: "Tell us what you serve. We will send [10] packs that suit your menu, free.",
  businessTypes: ["Café", "Restaurant", "Cloud kitchen", "Packaged food"],
  serves: ["Hot food", "Drinks", "Cold food"],
  volumes: ["Under 1,000", "1,000 – 5,000", "5,000 – 20,000", "20,000+"],
  submit: "Send me samples",
  next: {
    title: "What happens next",
    steps: [
      "We confirm within [X] hours",
      "Samples arrive in [X] days",
      "A week later we call to hear what broke, and what did not",
    ],
  },
  talk: { title: "Prefer to talk?" },
};
