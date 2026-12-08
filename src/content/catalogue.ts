/**
 * The full Resydue catalogue, copied from the three product catalogues
 * (Export, India Bagasse, India Kraft · 2026). Codes, sizes, capacities and
 * pack quantities are exactly as printed there. Nothing here is a test result.
 *
 * "On request" means the figure is confirmed with each quotation.
 * "—" means not applicable or shared on request.
 */

export type ColKey = "size" | "capacity" | "length" | "diameter" | "width" | "pack";

export const colLabel: Record<ColKey, string> = {
  size: "Size (mm)",
  capacity: "Capacity",
  length: "Length",
  diameter: "Diameter",
  width: "Width",
  pack: "Pack · Carton",
};

export type Row = { code: string; name: string } & Partial<Record<ColKey, string>>;

export type Table = { title?: string; note?: string; cols: ColKey[]; rows: Row[] };

export type Category = {
  id: string;
  title: string;
  line: string;
  image?: string;
  imageAlt?: string;
  /** shown above the tables, e.g. kraft tub details */
  facts?: { k: string; v: string }[];
  badges?: string[];
  tables: Table[];
  footnote?: string;
};

const P = (pack: string, carton?: string) => (carton ? `${pack} · ${carton}` : pack);
const OR = "On request";

export const catalogue: Category[] = [
  {
    id: "kraft-tubs",
    title: "Kraft paper tubs",
    line: "Round and rectangular tubs with matching kraft lids, made for takeaway and delivery.",
    image: "/images/kraft-bowls-stacked-meal-lit.jpg",
    imageAlt: "Round and rectangular kraft paper tubs with lids, one open with rice",
    // "Food grade" and "BPA-free" are off until the team holds a report for them.
    badges: ["Bio-based coating"],
    facts: [
      { k: "Material", v: "Kraft paperboard, bio-based coating" },
      { k: "Lid", v: "Matching kraft lid" },
      { k: "Branding", v: "Available for custom print" },
    ],
    tables: [
      {
        cols: ["size", "pack"],
        rows: [
          { code: "KR-TR", name: "Round Tub with Lid · gravies, curries, salads and desserts", size: "With your quotation", pack: OR },
          { code: "KR-TQ", name: "Rectangular Tub with Lid · rice, biryani, noodles and salads", size: "With your quotation", pack: OR },
        ],
      },
    ],
  },
  {
    id: "cake-boxes",
    title: "Cake boxes",
    line: "Kraft paper cake boxes with a window, and plain paper cake boxes, for cakes, pastries and bakes.",
    image: "/images/cake-box-window.jpg",
    imageAlt: "Kraft cake box with a window, holding small jam tarts",
    tables: [
      {
        cols: ["size", "pack"],
        rows: [
          { code: "CB-KW", name: "Kraft Paper Cake Box with Window", size: OR, pack: OR },
          { code: "CB-PP", name: "Paper Cake Box", size: OR, pack: OR },
        ],
      },
    ],
    footnote: "Representative images. Tell us the cake sizes you sell; box sizes, pack and carton quantities are confirmed with your quotation.",
  },
  {
    id: "bowls-with-lids",
    title: "Round bowls & dip bowls",
    line: "Round bowls from 250 ml to 1,000 ml for gravies, rice, noodles and salads, plus dip bowls for sauces and chutneys. Every bowl comes with a lid.",
    image: "/images/bowls-stacked-salad-lit.jpg",
    imageAlt: "Bagasse bowls with lids, stacked beside an open bowl of salad",
    tables: [
      {
        cols: ["capacity", "pack"],
        rows: [
          { code: "BG-RB250", name: "Round Bowl with Lid", capacity: "250 ml", pack: P("50", "2,000") },
          { code: "BG-RB350", name: "Round Bowl with Lid", capacity: "350 ml", pack: P("50", "2,000") },
          { code: "BG-RB500", name: "Round Bowl with Lid", capacity: "500 ml", pack: P("100", "600") },
          { code: "BG-RB750", name: "Round Bowl with Lid", capacity: "750 ml", pack: P("100", "600") },
          { code: "BG-RB1000", name: "Round Bowl with Lid", capacity: "1,000 ml", pack: P("100", "400") },
          { code: "BG-DB60", name: "Dip Bowl with Lid", capacity: "60 ml · 2 oz", pack: P("100", "1,000") },
          { code: "BG-DB120", name: "Dip Bowl with Lid", capacity: "120 ml · 4 oz", pack: P("100", "2,000") },
        ],
      },
    ],
  },
  {
    id: "containers",
    title: "Rectangular & oval containers",
    line: "Deep containers for meals, rice and sides, each with a matching lid.",
    image: "/images/boxes-flatlay-meals-lit.jpg",
    imageAlt: "Bagasse containers with meals, seen from above",
    tables: [
      {
        cols: ["size", "capacity", "pack"],
        rows: [
          { code: "BG-RC500", name: "Rectangular Container with Lid", size: "—", capacity: "500 ml", pack: P("100", "600") },
          { code: "BG-RC750", name: "Rectangular Container with Lid", size: "175 × 155 × 54.2 (lid 10.6)", capacity: "750 ml", pack: P("100", "600") },
          { code: "BG-RC1000", name: "Rectangular Container with Lid", size: "—", capacity: "1,000 ml", pack: P("100", "600") },
          { code: "BG-OC500", name: "Oval Container with Lid", size: "235 × 129 × 42.2 (lid 10.6)", capacity: "500 ml", pack: OR },
        ],
      },
    ],
  },
  {
    id: "clamshells",
    title: "Clamshell boxes",
    line: "Hinged boxes for burgers, sandwiches, biryani and combo meals, in single and compartment formats.",
    image: "/images/clamshell-open-meal-lit.jpg",
    imageAlt: "Open three-compartment clamshell holding sandwiches, fries and falafel",
    tables: [
      {
        cols: ["size", "capacity", "pack"],
        rows: [
          { code: "BG-CS66", name: "6″ × 6″ Burger Clamshell", size: "153 × 150 × 43", capacity: "400 ml", pack: P("25", "500") },
          { code: "BG-CS88", name: "8″ × 8″ Clamshell", size: "210 × 210 × 45", capacity: "900 ml", pack: OR },
          { code: "BG-CS88-3", name: "8″ × 8″ Clamshell, 3-Compartment", size: "210 × 210 × 40", capacity: "850 ml", pack: OR },
          { code: "BG-CS96", name: "9″ × 6″ Biryani Clamshell", size: "240 × 145 × 40", capacity: "580 ml", pack: P("25", "250") },
          { code: "BG-CS99", name: "9″ × 9″ Clamshell", size: "228 × 230 × 50", capacity: "1,500 ml", pack: P("25", "400") },
          { code: "BG-CS99-3", name: "9″ × 9″ Clamshell, 3-Compartment", size: "228 × 230 × 51.7", capacity: "900 ml", pack: P("25", "400") },
          { code: "BG-CS106-2", name: "10″ × 6″ Clamshell, 2-Compartment", size: "250 × 160 × 50", capacity: "650 ml", pack: P("25", "500") },
        ],
      },
    ],
  },
  {
    id: "meal-trays",
    title: "Compartment meal trays",
    line: "Three, four, five and eight-compartment trays with lids for thalis, combos and corporate meals, plus a five-compartment school tray.",
    image: "/images/tray-held-curry-rice-lit.jpg",
    imageAlt: "A compartment tray of curry, rice and salad",
    tables: [
      {
        cols: ["size", "capacity", "pack"],
        rows: [
          { code: "BG-MT3", name: "3-Compartment Meal Tray with Lid", size: "243 × 197 × 34 (lid 15.3)", capacity: "850 ml", pack: P("25", "500") },
          { code: "BG-MT4", name: "4-Compartment Meal Tray with Lid", size: "280 × 216 × 34 (lid 14.4)", capacity: "1,080 ml", pack: P("25", "500") },
          { code: "BG-MT5", name: "5-Compartment Meal Tray with Lid", size: "280 × 216 × 34.6", capacity: "750 ml", pack: P("25", "500") },
          { code: "BG-MT8", name: "8-Compartment Meal Tray with Lid", size: "287 × 231 × 33.5 (lid 14.7)", capacity: "995 ml", pack: P("25", "500") },
          { code: "BG-MT5S", name: "5-Compartment School Tray", size: "273 × 220 × 24 (no lid)", capacity: "—", pack: OR },
        ],
      },
    ],
  },
  {
    id: "plates",
    title: "Plates & serving trays",
    line: "Round, square and compartment plates from 6″ to 12″, plus open serving trays.",
    tables: [
      {
        title: "Plates",
        cols: ["size", "capacity", "pack"],
        rows: [
          { code: "BG-PR06", name: "6″ Round Plate", size: "Ø 155 × 15.9", capacity: "180 ml", pack: P("25", "2,000") },
          { code: "BG-PR06D", name: "6″ Deep Round Plate", size: "Ø 140 × 25", capacity: "200 ml", pack: OR },
          { code: "BG-PR07", name: "7″ Round Plate", size: "Ø 180 × 17.4", capacity: "250 ml", pack: P("25", "2,000") },
          { code: "BG-PS07", name: "7″ Square Plate", size: "154 × 154 × 18", capacity: "350 ml", pack: P("25", "2,000") },
          { code: "BG-PR09", name: "9″ Round Plate", size: "Ø 220 × 18", capacity: "430 ml", pack: P("25", "1,000") },
          { code: "BG-PR09D", name: "9″ Deep Round Plate", size: "Ø 208 × 26.5", capacity: "560 ml", pack: OR },
          { code: "BG-PR09-3", name: "9″ Round Plate, 3-Compartment", size: "Ø 225 × 22", capacity: "380 ml", pack: P("25", "1,000") },
          { code: "BG-PR10", name: "10″ Round Plate", size: "Ø 250 × 22", capacity: "650 ml", pack: P("25", "1,000") },
          { code: "BG-PR10-3", name: "10″ Round Plate, 3-Compartment", size: "Ø 257 × 23", capacity: "550 ml", pack: P("25", "1,000") },
          { code: "BG-PS10-3", name: "10″ Square Plate, 3-Compartment", size: "246 × 234 × 28.45", capacity: "580 ml", pack: OR },
          { code: "BG-PR11", name: "11″ Round Plate", size: "Ø 285 × 20", capacity: "860 ml", pack: OR },
          { code: "BG-PR11-4", name: "11″ Round Plate, 4-Compartment", size: "Ø 280 × 27", capacity: "700 ml", pack: OR },
          { code: "BG-PR12", name: "12″ Round Plate", size: "Ø 295 × 25", capacity: "850 ml", pack: P("25", "1,000") },
          { code: "BG-PR12-4", name: "12″ Round Plate, 4-Compartment", size: "Ø 290 × 30", capacity: "750 ml", pack: OR },
        ],
      },
      {
        title: "Serving trays",
        cols: ["size", "capacity", "pack"],
        rows: [
          { code: "BG-TR1", name: "1D Square Tray", size: "136 × 136 × 22.5", capacity: "250 ml", pack: OR },
          { code: "BG-TR2", name: "2D Rectangular Tray", size: "210 × 135 × 22.4", capacity: "410 ml", pack: OR },
          { code: "BG-TR4", name: "4D Rectangular Tray", size: "245 × 180 × 30", capacity: "850 ml", pack: OR },
        ],
      },
    ],
  },
  {
    id: "bowls-lids",
    title: "Open bowls & cup lids",
    line: "Open bowls from 110 ml to 480 ml, sipper and flat lids for 200 to 350 ml cups, and a four-cup holder.",
    tables: [
      {
        title: "Bowls",
        cols: ["size", "capacity", "pack"],
        rows: [
          { code: "BG-BW110", name: "Square Bowl", size: "83 × 83 × 35", capacity: "110 ml", pack: P("100", "3,000") },
          { code: "BG-BW150", name: "4″ × 4″ Square Bowl", size: "102 × 102 × 50", capacity: "150 ml", pack: OR },
          { code: "BG-BW180", name: "Round Bowl", size: "Ø 93.5 × 45", capacity: "180 ml · 6 oz", pack: P("25", "3,000") },
          { code: "BG-BW210", name: "Round Bowl", size: "Ø 115 × 45", capacity: "210 ml · 7 oz", pack: OR },
          { code: "BG-BW240", name: "Round Bowl", size: "Ø 120 × 51.6", capacity: "240 ml · 8 oz", pack: P("25", "3,000") },
          { code: "BG-BW360", name: "Round Bowl", size: "Ø 150 × 37", capacity: "360 ml · 12 oz", pack: P("25", "2,000") },
          { code: "BG-BW480", name: "Round Bowl", size: "Ø 146 × 56", capacity: "480 ml · 16 oz", pack: P("25", "2,000") },
        ],
      },
      {
        title: "Cup lids & holder",
        note: "80 mm and 90 mm lids measure Ø 85 mm and Ø 95 mm overall.",
        cols: ["size", "capacity", "pack"],
        rows: [
          { code: "BG-LS73", name: "Sipper Lid, 73 mm", size: "—", capacity: "200 ml cup", pack: P("50", "1,000") },
          { code: "BG-LS80", name: "Sipper Lid, 80 mm", size: "Ø 85", capacity: "250 ml cup", pack: P("50", "1,000") },
          { code: "BG-LS90", name: "Sipper Lid, 90 mm", size: "Ø 95", capacity: "350 ml cup", pack: P("50", "1,000") },
          { code: "BG-LF80", name: "Flat Lid with Straw Slot, 80 mm", size: "Ø 85", capacity: "250 ml cup", pack: P("50", "1,000") },
          { code: "BG-LF90", name: "Flat Lid with Straw Slot, 90 mm", size: "Ø 95", capacity: "350 ml cup", pack: P("50", "1,000") },
          { code: "BG-CH4", name: "4-Cup Holder", size: "—", capacity: "—", pack: OR },
        ],
      },
    ],
  },
  {
    id: "straws",
    title: "Coconut leaf & rice straws",
    line: "Two plant-based straws, each in four sizes: cocktail, juice, shake and bubble tea.",
    image: "/images/straws-coconut-leaf.jpg",
    imageAlt: "Coconut leaf straws in a wooden bowl",
    tables: [
      {
        title: "Coconut leaf straws",
        note: "Made from coconut leaves.",
        cols: ["length", "diameter", "pack"],
        rows: [
          { code: "CL-CKT", name: "Cocktail Straw", length: "5″ · 127 mm", diameter: "6 mm", pack: OR },
          { code: "CL-JCE", name: "Juice Straw", length: "8″ · 203 mm", diameter: "6 mm", pack: OR },
          { code: "CL-SHK", name: "Shake Straw", length: "8″ · 203 mm", diameter: "8 mm", pack: OR },
          { code: "CL-BBT", name: "Bubble Tea Straw", length: "8″ · 203 mm", diameter: "12 mm", pack: OR },
        ],
      },
      {
        title: "Rice straws",
        note: "Made from tapioca powder and rice starch.",
        cols: ["length", "diameter", "pack"],
        rows: [
          { code: "RS-CKT", name: "Cocktail Straw", length: "8″ · 203 mm", diameter: "6.5 mm", pack: OR },
          { code: "RS-JCE", name: "Juice Straw", length: "8″ · 203 mm", diameter: "8 mm", pack: OR },
          { code: "RS-SHK", name: "Shake Straw", length: "8″ · 203 mm", diameter: "10 mm", pack: OR },
          { code: "RS-BBT", name: "Bubble Tea Straw", length: "8″ · 203 mm", diameter: "13 mm", pack: OR },
        ],
      },
    ],
  },
  {
    id: "cutlery",
    title: "Natural fibre & edible cutlery",
    line: "Natural fibre knives, forks and spoons, and edible spoons made from rice and wheat flour.",
    image: "/images/spoons-edible.jpg",
    imageAlt: "A pile of edible spoons on a dark plate",
    tables: [
      {
        title: "Natural fibre cutlery",
        cols: ["length", "width", "pack"],
        rows: [
          { code: "NF-KNF", name: "Butter Knife", length: "160 mm", width: "20 mm", pack: OR },
          { code: "NF-FRK", name: "Fork", length: "155 mm", width: "28 mm", pack: OR },
          { code: "NF-ICS", name: "Ice Cream Spoon", length: "93 mm", width: "25 mm", pack: OR },
          { code: "NF-TBS", name: "Table Spoon", length: "160 mm", width: "20 mm", pack: OR },
        ],
      },
      {
        title: "Edible spoons",
        note: "Made from rice and wheat flour. Available salted and sweet. Contains wheat (gluten).",
        cols: ["length", "pack"],
        rows: [
          { code: "ED-SALT", name: "Edible Spoon, Salted", length: "140 mm", pack: OR },
          { code: "ED-SWEET", name: "Edible Spoon, Sweet", length: "140 mm", pack: OR },
        ],
      },
    ],
  },
];

const countRows = (c: Category) => c.tables.reduce((n, t) => n + t.rows.length, 0);

/*
 * The three printed catalogues. Each lists only what its own PDF contains:
 * categories (in the PDF's order), material notes, branding and ordering.
 */

export type Card = { k: string; v: string };

export type Edition = {
  id: "india-bagasse" | "india-kraft" | "export";
  market: string;
  name: string;
  title: string;
  line: string;
  categories: string[];
  materials?: Card[];
  branding: { title: string; body: string; groups: { label: string; cards: Card[] }[]; note?: Card };
  ordering: "india" | "export";
  menuHelp: boolean;
  nominalNote: boolean;
};

const bagasseCategories = ["bowls-with-lids", "containers", "clamshells", "meal-trays", "plates", "bowls-lids"];

const tubPrintSteps: Card[] = [
  { k: "Design", v: "Our in-house designers develop the look of your tub." },
  { k: "Die line", v: "Our customisation team sets up the die line for your tub size." },
  { k: "Artwork", v: "We prepare print-ready artwork. You approve it before production." },
  { k: "Order", v: "Custom print at fixed minimums, confirmed with your quotation." },
];

const stickersAndSleeves: Card[] = [
  { k: "Stickers", v: "Custom-printed labels for lids and boxes: your logo, a seal, or a menu marker." },
  { k: "Sleeves", v: "Printed sleeves that wrap boxes and containers, giving your brand a full surface without a custom mould." },
];

export const editions: Edition[] = [
  {
    id: "india-bagasse",
    market: "India",
    name: "Bagasse",
    title: "Bagasse tableware & takeaway.",
    line: "Bowls, containers, clamshells, meal trays, plates and lids for restaurants, cafés, bakeries and cloud kitchens.",
    categories: bagasseCategories,
    materials: [
      {
        k: "What is bagasse?",
        v: "The fibre left behind when sugarcane is crushed for juice and sugar. It is pulped and moulded under heat and pressure into plates, bowls and boxes: sturdy, plant-based tableware made from a crop by-product.",
      },
    ],
    branding: {
      title: "Make it yours.",
      body: "Brand any item in the bagasse range with custom stickers and sleeves. Our in-house design team prepares the artwork, and you approve it before we produce.",
      groups: [{ label: "Stickers and sleeves", cards: stickersAndSleeves }],
      note: { k: "How it works", v: "Share your logo and quantities. We design, you approve, and we produce at fixed minimums confirmed with your quotation." },
    },
    ordering: "india",
    menuHelp: true,
    nominalNote: true,
  },
  {
    id: "india-kraft",
    market: "India",
    name: "Kraft",
    title: "Tubs, cake boxes, straws & cutlery.",
    line: "Kraft paper tubs and cake boxes, plant-based straws and cutlery for restaurants, cafés, bakeries and cloud kitchens.",
    categories: ["kraft-tubs", "cake-boxes", "straws", "cutlery"],
    branding: {
      title: "Your brand, on every tub.",
      body: "Custom-printed kraft tubs, handled end to end by our in-house team, from the first design to the finished order.",
      groups: [{ label: "Kraft tubs · custom print", cards: tubPrintSteps }],
      note: { k: "What to send us", v: "Your logo, brand colours, tub shape and quantity." },
    },
    ordering: "india",
    menuHelp: false,
    nominalNote: false,
  },
  {
    id: "export",
    market: "Export",
    name: "Full range",
    title: "Plant-based packaging for food service.",
    line: "Kraft paper tubs, sugarcane bagasse tableware, cake boxes, straws and cutlery for restaurants, cafés, bakeries and caterers.",
    categories: ["kraft-tubs", "cake-boxes", ...bagasseCategories, "straws", "cutlery"],
    materials: [
      { k: "Kraft & paper", v: "Kraft paperboard tubs with a bio-based coating, and paper cake boxes." },
      { k: "Sugarcane bagasse", v: "The fibre left after sugarcane is crushed, moulded into plates, bowls and boxes." },
      { k: "Coconut leaf & rice", v: "Straws made from coconut leaves, or from tapioca powder and rice starch." },
      { k: "Natural fibre & edible", v: "Natural fibre cutlery, and edible spoons made from rice and wheat flour." },
    ],
    branding: {
      title: "Your brand, on every box.",
      body: "Our in-house design team handles your branding from first design to finished order. You approve the artwork before we produce.",
      groups: [
        { label: "Kraft tubs · custom print", cards: tubPrintSteps },
        { label: "Bagasse range · stickers and sleeves", cards: stickersAndSleeves },
      ],
    },
    ordering: "export",
    menuHelp: true,
    nominalNote: true,
  },
];

export const editionCategories = (e: Edition) => e.categories.map((id) => catalogue.find((c) => c.id === id)!);

export const editionCount = (e: Edition) => editionCategories(e).reduce((n, c) => n + countRows(c), 0);

export const ordering = {
  india:
    "To order, share the product codes and quantities you need. We reply with a quotation covering sizes, pack and carton quantities, price and lead time.",
  export: {
    title: "Built for export.",
    steps: [
      { k: "Send us your enquiry", v: "Product codes and quantities, destination country and port, branding needs, and your target delivery date." },
      { k: "Get your quotation", v: "Sizes, pack and carton quantities, price, lead time and the compliance documents available for your market." },
      { k: "Approve samples and artwork", v: "Check samples and approve any branded artwork before production begins." },
      { k: "We ship", v: "Export shipments travel with a commercial invoice, packing list and certificate of origin." },
    ],
    example: {
      label: "Example enquiry",
      text: "BG-RB500 × 20 cartons · BG-CS66 × 10 cartons · BG-MT4 × 10 cartons. Destination: Jebel Ali, UAE. Branding: logo stickers on lids. Needed by: March.",
      note: "Illustrative only.",
    },
    compliance:
      "Food-contact and material requirements differ by market. We confirm the documents your market needs before we confirm your order.",
  },
  menu: {
    title: "Planning a menu?",
    body: "Tell us your dishes and portion sizes, and we will recommend the right plates, bowls and boxes for each.",
  },
  readNote: "Sizes and capacities are nominal and can vary slightly between production batches. “On request” is confirmed with every quotation.",
};
