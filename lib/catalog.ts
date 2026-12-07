export const categories = {
  hoodies: "Hoodies & Sweatshirts",
  outerwear: "Jackets & Outerwear",
  "t-shirts": "T-Shirts",
  bottoms: "Bottoms",
  accessories: "Accessories",
};
export type Category = keyof typeof categories;
export const colours = {
  Carbon: "#202020",
  Ash: "#8c8b87",
  Bone: "#ddd9cc",
  Olive: "#545848",
  Stone: "#ada797",
};
export type Colour = keyof typeof colours;
export const collections = [
  {
    slug: "concrete-culture",
    name: "Concrete Culture",
    number: "001",
    photo: "stairs",
    tone: "#292929",
    text: "Heavyweight layers and loose silhouettes built for the routes we make our own. From concrete estates to the studio floor.",
  },
  {
    slug: "after-hours",
    name: "After Hours",
    number: "002",
    photo: "night",
    tone: "#141414",
    text: "Black nylon, generous insulation and hardware that catches the light. For the long way home.",
  },
  {
    slug: "off-the-grid",
    name: "Off the Grid",
    number: "003",
    photo: "utility",
    tone: "#545848",
    text: "Olive, stone and hardwearing fabrics. Utility pieces with room to move through a city that never stands still.",
  },
];
type Entry = [string, number, Category, number, Colour[], string, string];
const entries: Entry[] = [
  [
    "Concrete Heavyweight Hoodie",
    85,
    "hoodies",
    0,
    ["Carbon", "Ash"],
    "480 gsm brushed cotton fleece",
    "Dropped shoulders, a double-layer hood and a deep kangaroo pocket.",
  ],
  [
    "Eko Oversized Hoodie",
    90,
    "hoodies",
    0,
    ["Ash", "Carbon"],
    "460 gsm cotton loopback",
    "A broad, boxy cut with an oversized hood and heavy rib cuffs.",
  ],
  [
    "After Hours Zip-Up",
    95,
    "hoodies",
    1,
    ["Carbon", "Ash"],
    "440 gsm brushed cotton fleece",
    "A roomy zip-through layer with split front pockets and a two-way metal zip.",
  ],
  [
    "Asphalt Puffer Jacket",
    165,
    "outerwear",
    1,
    ["Carbon", "Olive"],
    "110 gsm recycled nylon shell with recycled polyester fill",
    "Wide baffles, a high insulated collar and adjustable hem.",
  ],
  [
    "District Technical Gilet",
    110,
    "outerwear",
    1,
    ["Carbon", "Olive"],
    "145 gsm recycled nylon ripstop with polyester fill",
    "A sleeveless ripstop layer with zipped storage and a matte finish.",
  ],
  [
    "No Borders Windbreaker",
    120,
    "outerwear",
    2,
    ["Olive", "Carbon"],
    "125 gsm recycled nylon ripstop",
    "A lightweight shell with a drawcord hood and adjustable cuffs.",
  ],
  [
    "Underground Bomber",
    145,
    "outerwear",
    1,
    ["Carbon", "Olive"],
    "190 gsm nylon twill with polyester lining",
    "Rounded sleeves, ribbed trim and a utility sleeve pocket.",
  ],
  [
    "Lagos Graphic Tee",
    45,
    "t-shirts",
    0,
    ["Bone", "Carbon"],
    "260 gsm cotton jersey",
    "An oversized tee with a street-poster print and a substantial ribbed collar.",
  ],
  [
    "Borough Cargo Trousers",
    80,
    "bottoms",
    2,
    ["Olive", "Stone"],
    "280 gsm cotton ripstop",
    "A straight leg with articulated knees and deep cargo pockets.",
  ],
  [
    "Everyday Heavyweight Joggers",
    65,
    "bottoms",
    0,
    ["Ash", "Carbon"],
    "450 gsm brushed cotton fleece",
    "Relaxed through the leg with a drawcord waist and elastic cuffs.",
  ],
  [
    "Concrete Tracksuit Set",
    150,
    "hoodies",
    0,
    ["Ash", "Carbon"],
    "460 gsm cotton loopback",
    "A matched oversized hoodie and relaxed jogger with tonal stitching.",
  ],
  [
    "Midnight Utility Jacket",
    135,
    "outerwear",
    1,
    ["Carbon", "Olive"],
    "310 gsm cotton canvas",
    "A square-cut work jacket with a storm flap and oversized patch pockets.",
  ],
  [
    "Off Grid Sweatshirt",
    75,
    "hoodies",
    2,
    ["Stone", "Olive"],
    "420 gsm cotton loopback",
    "A relaxed crewneck with broad rib trim and reinforced shoulder seams.",
  ],
  [
    "VÉRAKO Ribbed Beanie",
    30,
    "accessories",
    1,
    ["Carbon", "Ash"],
    "Double-layer merino and recycled nylon knit",
    "A deep fold-over cuff for an adjustable fit.",
  ],
  [
    "District Cap",
    35,
    "accessories",
    2,
    ["Olive", "Carbon"],
    "300 gsm cotton twill",
    "A low-profile six-panel cap with an adjustable back strap.",
  ],
  [
    "Studio Heavyweight Tee",
    40,
    "t-shirts",
    0,
    ["Bone", "Ash"],
    "280 gsm cotton jersey",
    "A clean oversized tee with a wide neckline and dropped shoulders.",
  ],
  [
    "Transit Crossbody",
    55,
    "accessories",
    1,
    ["Carbon", "Olive"],
    "210 gsm recycled nylon with polyester lining",
    "A compact crossbody with an adjustable strap and internal zip pocket.",
  ],
  [
    "Estate Cargo Shorts",
    60,
    "bottoms",
    2,
    ["Stone", "Olive"],
    "270 gsm cotton twill",
    "A wide knee-length cut with bellows pockets and an adjustable waist.",
  ],
  [
    "Terrain Half-Zip Fleece",
    88,
    "hoodies",
    2,
    ["Olive", "Stone"],
    "330 gsm recycled polyester pile fleece",
    "A warm stand-collar fleece with a half zip and binding at the cuffs.",
  ],
  [
    "Frequency Washed Tee",
    48,
    "t-shirts",
    1,
    ["Carbon", "Ash"],
    "250 gsm garment-washed cotton jersey",
    "A wide-cut tee with a faded print and a soft washed finish.",
  ],
];
export const products = entries.map(
  (
    [name, price, category, collection, variants, material, description],
    index,
  ) => ({
    name,
    price,
    category,
    collection,
    variants,
    material,
    description,
    slug: name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-"),
    images: ["front", "back", "detail"].map(
      (view) => `/verako/p${index + 1}-${view}.webp`,
    ),
    sizes:
      category === "accessories"
        ? ["One size"]
        : ["XS", "S", "M", "L", "XL", "XXL"],
    care:
      category === "accessories"
        ? "Spot clean with a damp cloth and air dry."
        : "Wash gently at 30°C with similar colours. Air dry. Do not tumble dry.",
  }),
);
export type Product = (typeof products)[number];
export const money = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);
export const campaign = (name: string) => `/verako/${name}.webp`;
