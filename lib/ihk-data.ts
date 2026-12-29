export const IHK_BRAND = {
  name: "IHK Dryfruits",
  fullName: "International Hare Krishna Dryfruit",
  shortWordmark: "IHK DRYFRUITS",
  tagline: "Pure, Fresh & Naturally Delicious",
  whatsappNumber: "919766017917",
  phoneDisplay: "+91 97660 17917",
  emails: ["info@ihkdryfruits.com", "sale@ihkdryfruits.com"] as const,
  addressLines: [
    "PLOT NO- 34, Near Bharat Petrol Pump,",
    "District Center, Chandrasekharpur,",
    "Bhubaneswar, Odisha 751016",
  ] as const,
  storeHours: "Monday – Sunday · 9:30 AM – 9:30 PM IST",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${IHK_BRAND.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const WHATSAPP_ORDER_URL = buildWhatsAppUrl(
  "Namaste IHK Dryfruits! I would like to place an order or request your latest price list from Bhubaneswar."
);

export const IHK_ANNOUNCEMENT_TEXT =
  "Direct UAE Imports & Freshly Packed Dry Fruits in Bhubaneswar • Free Shipping Over ₹1,000";

export interface IhkQuickLink {
  label: string;
  href: string;
}

export const IHK_QUICK_LINKS: readonly IhkQuickLink[] = [
  { label: "Dry Fruits", href: "/gallery?category=dry-fruits" },
  { label: "Seeds", href: "/gallery?category=seeds" },
  { label: "Berries", href: "/gallery?category=berries" },
  { label: "Ayurvedic", href: "/gallery?category=ayurvedic" },
  { label: "Gift Packs", href: "/gallery?category=gift-packs" },
  { label: "UAE Imports", href: "/gallery?q=UAE" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export interface IhkMenuNode {
  title: string;
  href: string;
  children?: readonly { title: string; href: string }[];
}

export const IHK_MENU_TREE: readonly IhkMenuNode[] = [
  {
    title: "Dry Fruits",
    href: "/gallery?category=dry-fruits",
    children: [
      { title: "California & Mamra Almonds", href: "/product?item=california-mamra-almonds" },
      { title: "Whole Jumbo & Roasted Cashews", href: "/product?item=whole-jumbo-cashews" },
      { title: "Iranian Split Pistachios", href: "/product?item=iranian-split-pistachios" },
      { title: "Chilean Walnuts (Inshell & Kernel)", href: "/product?item=chilean-walnut-kernels" },
      { title: "UAE Medjool Dates & Golden Raisins", href: "/product?item=uae-medjool-dates" },
    ],
  },
  {
    title: "Seeds & Superfoods",
    href: "/gallery?category=seeds",
    children: [
      { title: "Raw Pumpkin & Sunflower Seeds", href: "/product?item=raw-pumpkin-seeds" },
      { title: "Organic Chia & Roasted Flax Seeds", href: "/product?item=organic-chia-seeds" },
      { title: "Sabja Basil & Watermelon Seeds", href: "/product?item=sabja-basil-seeds" },
      { title: "7-Seed Daily Wellness Mix & Halim", href: "/product?item=seven-seed-super-mix" },
    ],
  },
  {
    title: "Berries & Botanicals",
    href: "/gallery?category=berries",
    children: [
      { title: "Ruby Dried Cranberries", href: "/product?item=ruby-dried-cranberries" },
      { title: "Wild Dehydrated Blueberries", href: "/product?item=wild-blueberries" },
      { title: "Freeze-Dried Raspberries & Strawberries", href: "/product?item=freeze-dried-raspberries" },
      { title: "Himalayan Goji & Rose Berries", href: "/product?item=himalayan-goji-berries" },
    ],
  },
  {
    title: "Ayurvedic & Gift Packs",
    href: "/gallery?category=ayurvedic",
    children: [
      { title: "Kashmiri Mongra Saffron & Honey", href: "/product?item=kashmiri-mongra-saffron" },
      { title: "Festive Corporate & Wedding Trunks", href: "/product?item=royal-heritage-hamper" },
      { title: "Direct UAE Import Signature Boxes", href: "/gallery?q=UAE" },
    ],
  },
  {
    title: "Our Bhubaneswar Store",
    href: "/about",
    children: [
      { title: "7-Step Quality & Sourcing Process", href: "/about" },
      { title: "Retail & Bulk Inquiries", href: "/contact" },
      { title: "Order via WhatsApp (+91 97660 17917)", href: WHATSAPP_ORDER_URL },
    ],
  },
];

export interface IhkFeaturedMenuCard {
  label: string;
  image: string;
  href: string;
}

export const IHK_FEATURED_MENU_CARDS: readonly IhkFeaturedMenuCard[] = [
  {
    label: "Direct UAE Medjool Dates",
    image: "/images/card-uae-dates.jpg",
    href: "/product?item=uae-medjool-dates",
  },
  {
    label: "Seeds & Antioxidant Berries",
    image: "/images/card-seeds-berries.jpg",
    href: "/gallery?category=berries",
  },
  {
    label: "Festive & Corporate Gift Packs",
    image: "/images/card-luxury-gifting.jpg",
    href: "/product?item=royal-heritage-hamper",
  },
];

export const IHK_HERO_CONTENT = {
  eyebrow: "Chandrasekharpur, Bhubaneswar · Direct UAE Imports",
  headline: "IHK Dryfruits — Pure, Fresh & Naturally Delicious",
  subcopy:
    "International Hare Krishna Dryfruit brings hand-graded California almonds, jumbo W180 cashews, Iranian pistachios, Medjool dates, superfood seeds, and Ayurvedic essentials straight to your table.",
  primaryCta: { label: "Explore Collection", href: "/gallery" },
  secondaryCta: {
    label: "Order via WhatsApp",
    href: buildWhatsAppUrl(
      "Namaste IHK Dryfruits! I visited your homepage and want to order fresh dry fruits."
    ),
  },
  backgroundImage: "/images/hero-dryfruits.jpg",
  backgroundAlt:
    "Curated golden assortment of almonds, roasted cashews, Iranian pistachios, and Medjool dates in antique brass bowls at IHK Dryfruits",
} as const;

export const IHK_STATEMENT_PARAGRAPHS: readonly string[] = [
  "At International Hare Krishna Dryfruit (IHK Dryfruits), every harvest begins with disciplined provenance. From direct UAE import shipments of velvety Medjool dates and orchard-fresh California almonds to bold Malabar cashews and Himalayan walnuts, we curate only single-origin, Grade-A lots tested for natural oil richness and crisp crunch.",
  "Inside our Chandrasekharpur flagship in Bhubaneswar, dedicated cold-storage rooms preserve delicate micronutrients year-round. Small-batch, oil-free roasting brings out warm caramelized aroma without artificial glazes, excess salt, or chemical preservatives.",
  "Whether crafting morning smoothie blends with raw pumpkin, chia, and ruby cranberries, or preparing saffron-infused Ayurvedic rituals, families across Odisha trust IHK Dryfruits for airtight food-grade sealing that locks in orchard freshness from first scoop to final almond.",
  "Guided by warm hospitality and transparent weights, we also design bespoke festive, wedding, and corporate gift trunks—wrapped complimentary with satin ribbons and dispatched nationwide with free shipping on every order above ₹1,000.",
];

export const IHK_STATEMENT_AUTHOR = {
  title: "IHK Dryfruits — Chandrasekharpur, Bhubaneswar",
  subtitle: "International Hare Krishna Dryfruit · Direct UAE Imports & Hygienic Packing",
} as const;

export interface IhkFeaturedCollectionCard {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  image: string;
  alt: string;
}

export const IHK_FEATURED_COLLECTIONS: readonly IhkFeaturedCollectionCard[] = [
  {
    id: "dry-fruits",
    label: "Premium Dry Fruits",
    subtitle: "California Mamra Almonds, W180 Cashews, Iranian Pistachios & Medjool Dates",
    href: "/gallery?category=dry-fruits",
    image: "/images/dryfruits-almonds-cashews.jpg",
    alt: "Roasted cashews and Mamra almonds arranged in hammered brass bowls",
  },
  {
    id: "seeds",
    label: "Nutrient-Rich Seeds",
    subtitle: "Pumpkin, Sunflower, Watermelon, Chia, Flax, Sabja & Halim Seeds",
    href: "/gallery?category=seeds",
    image: "/images/card-seeds-berries.jpg",
    alt: "Artisan organic pumpkin seeds, chia, flax, and superfruit blend",
  },
  {
    id: "berries",
    label: "Antioxidant Berries",
    subtitle: "Cranberries, Wild Blueberries, Raspberries, Strawberries & Goji Berries",
    href: "/gallery?category=berries",
    image: "/images/berries-collection.jpg",
    alt: "Dehydrated ruby cranberries, blueberries, goji berries, and rose petals",
  },
  {
    id: "ayurvedic",
    label: "Ayurvedic Essentials",
    subtitle: "Kashmiri Mongra Saffron, Wild Forest Honey & Holistic Spice Rituals",
    href: "/gallery?category=ayurvedic",
    image: "/images/ayurvedic-essentials.jpg",
    alt: "Kashmiri saffron threads, green cardamom, and raw wild forest honey",
  },
  {
    id: "gift-packs",
    label: "Festive Gift Packs",
    subtitle: "Bespoke Brass Canisters, Wedding Hamper Trunks & Corporate Gifting",
    href: "/gallery?category=gift-packs",
    image: "/images/card-luxury-gifting.jpg",
    alt: "Luxury festive dry fruit gift box with saffron ribbon and assorted nuts",
  },
];

export interface IhkCatalogFilter {
  slug: string;
  name: string;
}

export const IHK_CATALOG_FILTERS: readonly IhkCatalogFilter[] = [
  { slug: "", name: "All" },
  { slug: "dry-fruits", name: "Dry Fruits" },
  { slug: "seeds", name: "Seeds" },
  { slug: "berries", name: "Berries" },
  { slug: "ayurvedic", name: "Ayurvedic" },
  { slug: "gift-packs", name: "Gift Packs" },
];

export interface IhkPackPrice {
  weight: "250g" | "500g" | "1kg";
  price: number;
}

export interface IhkProductItem {
  id: string;
  slug: string;
  title: string;
  category: "dry-fruits" | "seeds" | "berries" | "ayurvedic" | "gift-packs";
  categoryLabel: string;
  originBadge: string;
  localSrc: string;
  galleryPhotos: readonly { id: string; localSrc: string; alt: string }[];
  alt: string;
  shortNote: string;
  description: string;
  healthNotes: readonly string[];
  storageTips: string;
  packPrices: readonly IhkPackPrice[];
}

export const IHK_PRODUCTS: readonly IhkProductItem[] = [
  {
    id: "p-medjool",
    slug: "uae-medjool-dates",
    title: "Royal UAE Jumbo Medjool Dates",
    category: "dry-fruits",
    categoryLabel: "Dry Fruits",
    originBadge: "Direct UAE Import • Grade A",
    localSrc: "/images/card-uae-dates.jpg",
    galleryPhotos: [
      { id: "m1", localSrc: "/images/card-uae-dates.jpg", alt: "Royal UAE Jumbo Medjool Dates close-up" },
      { id: "m2", localSrc: "/images/hero-dryfruits.jpg", alt: "Medjool dates alongside premium orchard dry fruits" },
      { id: "m3", localSrc: "/images/packing-quality.jpg", alt: "Airtight vacuum-sealed IHK freshness canister" },
    ],
    alt: "Velvety Royal UAE Jumbo Medjool Dates served on natural brass",
    shortNote: "Soft caramel-like texture · Direct cold-chain Dubai import",
    description:
      "Hand-selected from sunlit desert oases and brought via climate-controlled UAE imports to Bhubaneswar, our Jumbo Medjool Dates feature rich butterscotch sweetness, tender flesh, and zero added sugar syrup.",
    healthNotes: [
      "Natural slow-release energy rich in potassium and dietary fiber",
      "Zero added glucose syrup, sulfites, or artificial glazing",
      "Ideal pre-workout vitality snack and natural dessert sweetener",
    ],
    storageTips:
      "Keep refrigerated in the airtight IHK resealable pouch or glass jar at 4°C–10°C for up to 9 months.",
    packPrices: [
      { weight: "250g", price: 420 },
      { weight: "500g", price: 790 },
      { weight: "1kg", price: 1490 },
    ],
  },
  {
    id: "p-almonds",
    slug: "california-mamra-almonds",
    title: "California & Kashmiri Mamra Almonds",
    category: "dry-fruits",
    categoryLabel: "Dry Fruits",
    originBadge: "Direct Import • Extra Bold Grade",
    localSrc: "/images/dryfruits-almonds-cashews.jpg",
    galleryPhotos: [
      { id: "a1", localSrc: "/images/dryfruits-almonds-cashews.jpg", alt: "California and Mamra almonds in brass bowls" },
      { id: "a2", localSrc: "/images/hero-dryfruits.jpg", alt: "Unbleached whole almond kernels" },
      { id: "a3", localSrc: "/images/packing-quality.jpg", alt: "Hygienically sorted almond batch at IHK" },
    ],
    alt: "Whole unbleached Mamra almonds and roasted dry fruits",
    shortNote: "High natural oil content · Unpolished golden-brown skin",
    description:
      "Crisp, milky-sweet whole almond kernels sorted for uniform size and high vitamin E concentration. Soak overnight for creamy badam milk or enjoy stone-roasted with zero oil.",
    healthNotes: [
      "Dense source of Vitamin E, plant protein, and bone-healthy magnesium",
      "Contains beneficial monounsaturated fats supporting heart wellness",
      "Cold-stored in Chandrasekharpur to prevent rancidity in humid weather",
    ],
    storageTips: "Store in an airtight container away from direct sunlight; refrigerate after opening.",
    packPrices: [
      { weight: "250g", price: 360 },
      { weight: "500g", price: 690 },
      { weight: "1kg", price: 1320 },
    ],
  },
  {
    id: "p-cashews",
    slug: "whole-jumbo-cashews",
    title: "W180 Whole Jumbo & Roasted Cashews",
    category: "dry-fruits",
    categoryLabel: "Dry Fruits",
    originBadge: "King Grade W180 • Oil-Free",
    localSrc: "/images/hero-dryfruits.jpg",
    galleryPhotos: [
      { id: "c1", localSrc: "/images/hero-dryfruits.jpg", alt: "Creamy white W180 whole cashews and brass bowls" },
      { id: "c2", localSrc: "/images/dryfruits-almonds-cashews.jpg", alt: "Slow-roasted ivory cashews" },
      { id: "c3", localSrc: "/images/packing-quality.jpg", alt: "Hand-inspected jumbo cashew grades" },
    ],
    alt: "King-size W180 white whole cashews and lightly roasted kernels",
    shortNote: "Largest king-grade ivory kernels · Dry-roasted lightly salted option",
    description:
      "Our flagship W180 'King of Cashews' harvest boasts ivory-white, intact crescent kernels with unmistakable buttery crunch—available both raw orchard-fresh and slow hot-air roasted.",
    healthNotes: [
      "Rich in copper, zinc, and iron supporting immune vitality",
      "100% oil-free hot-air roasting preserves clean nutty flavor",
      "Zero broken splits guaranteed per airtight nitrogen-flushed pack",
    ],
    storageTips: "Seal tightly after each use in a cool cabinet or refrigerator crisper.",
    packPrices: [
      { weight: "250g", price: 390 },
      { weight: "500g", price: 750 },
      { weight: "1kg", price: 1440 },
    ],
  },
  {
    id: "p-pistachios",
    slug: "iranian-split-pistachios",
    title: "Iranian Akbari Split Pistachios",
    category: "dry-fruits",
    categoryLabel: "Dry Fruits",
    originBadge: "Direct UAE & Iran Lot • Naturally Open",
    localSrc: "/images/dryfruits-pistachios-walnuts.jpg",
    galleryPhotos: [
      { id: "pi1", localSrc: "/images/dryfruits-pistachios-walnuts.jpg", alt: "Vibrant emerald-kernel Iranian split pistachios" },
      { id: "pi2", localSrc: "/images/hero-dryfruits.jpg", alt: "Naturally open salted pistachios" },
      { id: "pi3", localSrc: "/images/store-interior.jpg", alt: "Pistachio display jars at IHK Bhubaneswar" },
    ],
    alt: "Naturally open Iranian Akbari pistachios with deep green kernels",
    shortNote: "Long Akbari shells · Light Himalayan pink salt finish",
    description:
      "Naturally tree-ripened until the shell splits open cleanly, revealing vibrant emerald kernels with aromatic sweetness and a delicate kiss of mountain salt.",
    healthNotes: [
      "Loaded with eye-protective lutein, zeaxanthin, and antioxidants",
      "Naturally cholesterol-free with high satiety fiber",
      "Small-batch roasted weekly in Bhubaneswar for peak crispness",
    ],
    storageTips: "Keep sealed in dry cool storage for 6 months or refrigerate up to 12 months.",
    packPrices: [
      { weight: "250g", price: 440 },
      { weight: "500g", price: 850 },
      { weight: "1kg", price: 1620 },
    ],
  },
  {
    id: "p-walnuts",
    slug: "chilean-walnut-kernels",
    title: "Chilean Walnut Inshell & Snow-White Kernels",
    category: "dry-fruits",
    categoryLabel: "Dry Fruits",
    originBadge: "Chandler Export Grade • Omega-3 Rich",
    localSrc: "/images/dryfruits-pistachios-walnuts.jpg",
    galleryPhotos: [
      { id: "w1", localSrc: "/images/dryfruits-pistachios-walnuts.jpg", alt: "Snow-white Chilean Chandler walnut halves" },
      { id: "w2", localSrc: "/images/hero-dryfruits.jpg", alt: "Inshell and shelled walnuts" },
      { id: "w3", localSrc: "/images/packing-quality.jpg", alt: "Vacuum-sealed walnut packs" },
    ],
    alt: "Whole Chilean walnut butterfly halves and crisp inshell walnuts",
    shortNote: "Light golden Chandler halves · Mild sweetness with zero bitterness",
    description:
      "Hand-cracked Chandler butterfly halves prized for their pale ivory appearance and mild, creamy finish—available both as thin-shelled whole walnuts and vacuum-sealed pure kernels.",
    healthNotes: [
      "Top plant source of ALA Omega-3 fatty acids for cognitive wellness",
      "Rich polyphenols support gut microbiome and heart vitality",
      "Vacuum-sealed immediately after shell cracking to protect natural oils",
    ],
    storageTips: "Refrigerate vacuum-opened walnut kernels in a tightly sealed glass container.",
    packPrices: [
      { weight: "250g", price: 410 },
      { weight: "500g", price: 780 },
      { weight: "1kg", price: 1490 },
    ],
  },
  {
    id: "p-raisins",
    slug: "golden-kishmish-raisins",
    title: "Golden Afghani Kishmish & Green Long Raisins",
    category: "dry-fruits",
    categoryLabel: "Dry Fruits",
    originBadge: "Sun-Dried Orchard Harvest • Unsulfured",
    localSrc: "/images/hero-dryfruits.jpg",
    galleryPhotos: [
      { id: "r1", localSrc: "/images/hero-dryfruits.jpg", alt: "Plump golden Kishmish raisins" },
      { id: "r2", localSrc: "/images/card-uae-dates.jpg", alt: "Sun-dried dates and golden raisins" },
    ],
    alt: "Translucent golden Afghani raisins and emerald seedless kishmish",
    shortNote: "Plump honeyed bite · Traditional festive kheer & snacking grade",
    description:
      "Sun-cured seedless vine grapes prized for their golden amber translucency, tender chew, and balanced nectar sweetness without sticky crystal coatings.",
    healthNotes: [
      "Iron and B-complex minerals support daily hemoglobin levels",
      "Natural soluble fiber aids comfortable digestion",
      "Sourced from clean shade-dried vineyards with zero artificial sulfur",
    ],
    storageTips: "Keep cool and tightly zippered; refrigerate during humid Odisha monsoons.",
    packPrices: [
      { weight: "250g", price: 210 },
      { weight: "500g", price: 395 },
      { weight: "1kg", price: 760 },
    ],
  },
  {
    id: "p-pumpkin-seeds",
    slug: "raw-pumpkin-seeds",
    title: "AAA Raw Green Pumpkin & Sunflower Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    originBadge: "Hulless Pepitas • High Magnesium",
    localSrc: "/images/card-seeds-berries.jpg",
    galleryPhotos: [
      { id: "s1", localSrc: "/images/card-seeds-berries.jpg", alt: "Emerald raw pumpkin seeds and sunflower kernels" },
      { id: "s2", localSrc: "/images/packing-quality.jpg", alt: "Sorted raw pepitas ready for packing" },
    ],
    alt: "Emerald hulless pumpkin seeds paired with creamy sunflower seeds",
    shortNote: "Crunchy, mineral-dense seeds for salads, muesli, and dry snacking",
    description:
      "Dark green Styrian-style hulless pumpkin seeds and mild nutty sunflower kernels—triple-sieved for zero grit and ready to toast or sprinkle directly onto breakfast bowls.",
    healthNotes: [
      "Exceptionally high plant zinc and magnesium for restful sleep & immunity",
      "Tryptophan and Vitamin E support cellular recovery",
      "Zero shell debris, zero oil, 100% single-ingredient seed",
    ],
    storageTips: "Store sealed below 22°C or refrigerate to preserve delicate polyunsaturated oils.",
    packPrices: [
      { weight: "250g", price: 240 },
      { weight: "500g", price: 460 },
      { weight: "1kg", price: 890 },
    ],
  },
  {
    id: "p-chia",
    slug: "organic-chia-seeds",
    title: "Raw Black Chia, Flax & Sabja Basil Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    originBadge: "Unprocessed Whole Seed • Hydration Trio",
    localSrc: "/images/card-seeds-berries.jpg",
    galleryPhotos: [
      { id: "ch1", localSrc: "/images/card-seeds-berries.jpg", alt: "Chia, roasted flax, and basil seed bowl" },
      { id: "ch2", localSrc: "/images/store-interior.jpg", alt: "Seed apothecary section at IHK Bhubaneswar" },
    ],
    alt: "Nutrient-dense chia seeds, golden flax, and Sabja basil seeds",
    shortNote: "Rapid gel absorption · Omega-3 hydration & cooling wellness",
    description:
      "Purity-tested tiny black chia seeds alongside omega-rich roasted flax and cooling Sabja basil seeds—curated for overnight puddings, summer sharbats, and gut-friendly daily drinks.",
    healthNotes: [
      "Absorbs up to 10× water weight to support sustained daily hydration",
      "High mucilage fiber nurtures healthy digestive rhythm",
      "100% raw, stone-cleaned and pesticide-residue screened",
    ],
    storageTips: "Keep completely moisture-free in an airtight glass jar.",
    packPrices: [
      { weight: "250g", price: 220 },
      { weight: "500g", price: 420 },
      { weight: "1kg", price: 810 },
    ],
  },
  {
    id: "p-seed-mix",
    slug: "seven-seed-super-mix",
    title: "7-Seed Super Mix, Watermelon & Halim Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    originBadge: "IHK House Blend • Zero Salt",
    localSrc: "/images/card-seeds-berries.jpg",
    galleryPhotos: [
      { id: "sm1", localSrc: "/images/card-seeds-berries.jpg", alt: "IHK 7-Seed Wellness Blend with halim and watermelon seeds" },
      { id: "sm2", localSrc: "/images/berries-collection.jpg", alt: "Superfood seed and berry blend" },
    ],
    alt: "Roasted 7-seed wellness blend featuring pumpkin, sunflower, watermelon, flax, chia, basil, and halim",
    shortNote: "Pumpkin, Sunflower, Watermelon, Chia, Flax, Sabja & Iron-Rich Halim",
    description:
      "Our signature Chandrasekharpur daily wellness blend combines seven crisp toasted seeds—including watermelon (magaj) and traditional garden cress (halim)—for effortless morning nutrition.",
    healthNotes: [
      "Complete plant protein & iron profile from Halim and watermelon kernels",
      "Slow dry-roasted for crunchy palatability straight from the spoon",
      "Loved by expecting mothers, fitness athletes, and seniors",
    ],
    storageTips: "Keep tightly lidded; refrigerate during humid weather for 8 months.",
    packPrices: [
      { weight: "250g", price: 270 },
      { weight: "500g", price: 510 },
      { weight: "1kg", price: 980 },
    ],
  },
  {
    id: "p-cranberries",
    slug: "ruby-dried-cranberries",
    title: "Sliced Ruby Cranberries & Wild Blueberries",
    category: "berries",
    categoryLabel: "Berries",
    originBadge: "North American Harvest • Antioxidant Rich",
    localSrc: "/images/berries-collection.jpg",
    galleryPhotos: [
      { id: "b1", localSrc: "/images/berries-collection.jpg", alt: "Ruby dried cranberries and wild blueberries in ceramic bowls" },
      { id: "b2", localSrc: "/images/card-seeds-berries.jpg", alt: "Whole berry and seed pairing" },
    ],
    alt: "Tangy sliced ruby red cranberries and deep indigo dehydrated blueberries",
    shortNote: "Tart-sweet orchard chew · Zero synthetic dyes or wax",
    description:
      "Sun-infused whole blueberries and ruby cranberry halves bursting with crisp berry tang—perfect folded into artisan chocolates, overnight oats, or savory salads.",
    healthNotes: [
      "Concentrated anthocyanins and proanthocyanidins combat oxidative stress",
      "Supports urinary tract wellness and glowing skin health",
      "Naturally low-sodium guilt-free dessert topping",
    ],
    storageTips: "Store sealed in refrigerator to retain moist berry suppleness.",
    packPrices: [
      { weight: "250g", price: 340 },
      { weight: "500g", price: 650 },
      { weight: "1kg", price: 1240 },
    ],
  },
  {
    id: "p-goji",
    slug: "himalayan-goji-berries",
    title: "Himalayan Goji, Strawberries & Freeze-Dried Raspberries",
    category: "berries",
    categoryLabel: "Berries",
    originBadge: "Gourmet Freeze-Dried • Vibrant Crunch",
    localSrc: "/images/berries-collection.jpg",
    galleryPhotos: [
      { id: "g1", localSrc: "/images/berries-collection.jpg", alt: "Goji berries, dried strawberries, and rose berries" },
      { id: "g2", localSrc: "/images/ayurvedic-essentials.jpg", alt: "Goji berries paired with floral infusions" },
    ],
    alt: "Sun-dried goji berries, whole strawberries, crisp raspberries, and rose berries",
    shortNote: "Crisp freeze-dried finish · Vitamin C & herbal infusion grade",
    description:
      "Delicate ruby-orange Goji wolfberries paired with fragrant freeze-dried raspberries, whole strawberries, and dried rose berries crafted for herbal teas and gourmet confectionery.",
    healthNotes: [
      "Beta-carotene and Vitamin C support collagen synthesis and vision",
      "Freeze-drying preserves over 95% of fresh berry phytonutrients",
      "Sulfite-free, dye-free natural fruit sweetness",
    ],
    storageTips: "Close zip lock firmly immediately to keep freeze-dried crispness.",
    packPrices: [
      { weight: "250g", price: 460 },
      { weight: "500g", price: 890 },
      { weight: "1kg", price: 1720 },
    ],
  },
  {
    id: "p-saffron",
    slug: "kashmiri-mongra-saffron",
    title: "Pampore Kashmiri Mongra Saffron & Ayurvedic Rituals",
    category: "ayurvedic",
    categoryLabel: "Ayurvedic",
    originBadge: "Pure Grade A1 • Crimson Stigmas",
    localSrc: "/images/ayurvedic-essentials.jpg",
    galleryPhotos: [
      { id: "ay1", localSrc: "/images/ayurvedic-essentials.jpg", alt: "Kashmiri Mongra saffron threads, cardamom, and wild forest honey" },
      { id: "ay2", localSrc: "/images/store-interior.jpg", alt: "Ayurvedic botanical apothecary display" },
    ],
    alt: "All-red Kashmiri Mongra saffron filaments beside green cardamom and forest honey",
    shortNote: "100% crimson filaments · Lab-verified crocin aroma strength",
    description:
      "Hand-harvested all-red saffron stigmas from Pampore paired with IHK's curated Ayurvedic pantry—whole green Malabar cardamom, raw forest honey, Ashwagandha root, and traditional digestive blends.",
    healthNotes: [
      "Supports calm mood balance, golden festive desserts, and sacred rituals",
      "Zero yellow floral filler or artificial dye bleeding",
      "Packed in UV-shielded keepsake airtight glass vials",
    ],
    storageTips: "Keep inside a cool dark drawer sealed tightly in original glass.",
    packPrices: [
      { weight: "250g", price: 850 },
      { weight: "500g", price: 1640 },
      { weight: "1kg", price: 3180 },
    ],
  },
  {
    id: "p-hamper",
    slug: "royal-heritage-hamper",
    title: "Royal Brass Heritage Hamper & Corporate Gift Trunk",
    category: "gift-packs",
    categoryLabel: "Gift Packs",
    originBadge: "Free Gift Wrapping • Bespoke Ribbon",
    localSrc: "/images/card-luxury-gifting.jpg",
    galleryPhotos: [
      { id: "gp1", localSrc: "/images/card-luxury-gifting.jpg", alt: "Luxury festive dry fruit gift box with saffron ribbon" },
      { id: "gp2", localSrc: "/images/packing-quality.jpg", alt: "Airtight gold lidded gift jars" },
      { id: "gp3", localSrc: "/images/hero-dryfruits.jpg", alt: "Assorted almonds, cashews, pistachios, and Medjool dates inside" },
    ],
    alt: "Luxury cream ivory and saffron gold festive gift trunk filled with assorted dry fruits",
    shortNote: "4-jar assortment (Almonds, W180 Cashews, Pistachios, Medjool Dates)",
    description:
      "Our bestselling festive and corporate gifting showcase in Bhubaneswar: airtight cream-and-gold canisters filled with roasted cashews, Mamra almonds, Iranian pistachios, and UAE Medjool dates—finished with complimentary pistachio-sage ribbon and personalized message card.",
    healthNotes: [
      "Zero refined mithai — wholesome guilt-free celebratory gifting",
      "Custom brass logo engraving available for corporate bulk orders (25+ boxes)",
      "Eligible for Free Shipping across Odisha & India on every hamper",
    ],
    storageTips: "Each individual jar stays sealed until opened by the recipient.",
    packPrices: [
      { weight: "250g", price: 1150 },
      { weight: "500g", price: 2150 },
      { weight: "1kg", price: 3950 },
    ],
  },
];

export const IHK_PRODUCT_DEFAULT = IHK_PRODUCTS[0];

export function getIhkProductBySlug(slug?: string | null): IhkProductItem {
  if (!slug) return IHK_PRODUCT_DEFAULT;
  return IHK_PRODUCTS.find((p) => p.slug === slug) ?? IHK_PRODUCT_DEFAULT;
}

export interface IhkAboutTimelineStep {
  id: string;
  eyebrow: string;
  markerLabel: string;
  markerTitle: string;
  title: string;
  description: string;
  localSrc: string;
}

export const IHK_QUALITY_STAGES: readonly IhkAboutTimelineStep[] = [
  {
    id: "step-1",
    eyebrow: "Step 01 · Global & UAE Provenance",
    markerLabel: "1. Orchard Sourcing",
    markerTitle: "1. Global & UAE Orchard Sourcing",
    title: "Global & UAE Orchard Sourcing",
    description:
      "Every season begins with direct partnerships across Dubai's premier date importers, California almond valleys, Iranian Akbari orchards, Chilean walnut estates, and Pampore saffron farms—eliminating middlemen and stale warehouse storage.",
    localSrc: "/images/card-uae-dates.jpg",
  },
  {
    id: "step-2",
    eyebrow: "Step 02 · Moisture & Size Grading",
    markerLabel: "2. Batch Inspection",
    markerTitle: "2. Batch Quality Inspection",
    title: "Batch Quality Inspection",
    description:
      "Each incoming lot undergoes strict visual sorting and moisture-meter checks to verify intact crescent geometry (W180 cashews), uniform skin color, and zero aflatoxin, weevil, or rancid oil notes.",
    localSrc: "/images/dryfruits-almonds-cashews.jpg",
  },
  {
    id: "step-3",
    eyebrow: "Step 03 · Small-Batch Craft",
    markerLabel: "3. Gentle Roasting",
    markerTitle: "3. Gentle Oil-Free Roasting",
    title: "Gentle Oil-Free Roasting",
    description:
      "Instead of deep-frying in refined oils, our roasted cashews, almonds, and 7-seed mixes are slow hot-air toasted in small weekly batches to awaken natural sweetness while preserving heart-healthy fats.",
    localSrc: "/images/dryfruits-pistachios-walnuts.jpg",
  },
  {
    id: "step-4",
    eyebrow: "Step 04 · Sealed Against Humidity",
    markerLabel: "4. Hygienic Packing",
    markerTitle: "4. Hygienic Airtight Packing",
    title: "Hygienic Airtight Packing",
    description:
      "Coastal Odisha humidity demands uncompromising packaging. Every order is weighed digitally inside food-safe stainless chutes and sealed inside multi-layer zip pouches or brushed metal gift canisters.",
    localSrc: "/images/packing-quality.jpg",
  },
  {
    id: "step-5",
    eyebrow: "Step 05 · Tailored Celebrations",
    markerLabel: "5. Festive Curation",
    markerTitle: "5. Custom Festive Gift Curation",
    title: "Custom Festive Gift Curation",
    description:
      "From Diwali and Rath Yatra to weddings and corporate milestones, our Chandrasekharpur team curates bespoke multi-compartment dry fruit hampers wrapped complimentary in signature cream and gold ribbons.",
    localSrc: "/images/card-luxury-gifting.jpg",
  },
  {
    id: "step-6",
    eyebrow: "Step 06 · Bhubaneswar Flagship",
    markerLabel: "6. Flagship Boutique",
    markerTitle: "6. Chandrasekharpur Flagship Store",
    title: "Chandrasekharpur Flagship Store",
    description:
      "Visit us at Plot No- 34, District Center, Near Bharat Petrol Pump, Chandrasekharpur—taste fresh samples straight from our temperature-controlled apothecary jars before taking them home.",
    localSrc: "/images/store-interior.jpg",
  },
  {
    id: "step-7",
    eyebrow: "Step 07 · Fast Local Dispatch",
    markerLabel: "7. Doorstep Delivery",
    markerTitle: "7. Doorstep Delivery Across Bhubaneswar",
    title: "Doorstep Delivery Across Bhubaneswar",
    description:
      "Orders placed via website or WhatsApp (+91 97660 17917) are hand-packed the same afternoon with Free Shipping on orders above ₹1,000 and our hassle-free 14-day freshness assurance.",
    localSrc: "/images/hero-dryfruits.jpg",
  },
];

export interface IhkCarouselSlide {
  id: string;
  title: string;
  localSrc: string;
  alt: string;
}

export const IHK_STORE_CAROUSEL_SLIDES: readonly IhkCarouselSlide[] = [
  {
    id: "slide-store",
    title: "Chandrasekharpur Flagship Apothecary — Plot No- 34",
    localSrc: "/images/store-interior.jpg",
    alt: "Warm dark espresso walnut shelving and apothecary jars inside IHK Dryfruits Bhubaneswar",
  },
  {
    id: "slide-dates",
    title: "Direct UAE Medjool Dates & Desert Harvest Vault",
    localSrc: "/images/card-uae-dates.jpg",
    alt: "Fresh Medjool dates displayed in cold-chain storage",
  },
  {
    id: "slide-nuts",
    title: "W180 Jumbo Cashews & Unbleached Mamra Almonds",
    localSrc: "/images/dryfruits-almonds-cashews.jpg",
    alt: "Whole cashews and almonds in brass bowls",
  },
  {
    id: "slide-seeds",
    title: "Superfood Seeds & Wild Antioxidant Berries",
    localSrc: "/images/berries-collection.jpg",
    alt: "Cranberries, blueberries, goji berries, and rose petals",
  },
  {
    id: "slide-ayurveda",
    title: "Kashmiri Mongra Saffron & Ayurvedic Pantry",
    localSrc: "/images/ayurvedic-essentials.jpg",
    alt: "Saffron filaments, green cardamom, and forest honey",
  },
  {
    id: "slide-gifting",
    title: "Hand-Wrapped Festive & Corporate Gift Trunks",
    localSrc: "/images/card-luxury-gifting.jpg",
    alt: "Luxury IHK Dryfruits festive gift box with sage silk ribbon",
  },
];

export interface IhkNarrativeSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export const IHK_ABOUT_NARRATIVES: readonly IhkNarrativeSection[] = [
  {
    id: "vision-mission",
    heading: "Our Vision & Purity Promise in Odisha",
    paragraphs: [
      "Founded as International Hare Krishna Dryfruit (IHK Dryfruits), our house rests on a simple conviction: families deserve dry fruits, seeds, berries, and Ayurvedic ingredients with complete honesty—exact net weight, genuine origin grading, and zero stale mixing.",
      "Every gram packed in our District Center, Chandrasekharpur boutique respects traditional sattvic nutrition while embracing cold-chain logistics from Dubai and global harvest regions.",
    ],
    bullets: [
      "100% Direct UAE Imports for Medjool Dates, Split Pistachios, and Pine Nuts",
      "Free Shipping across India on every retail order over ₹1,000",
      "14-Day Hassle-Free Quality Return Guarantee & Free Gift Wrapping",
      "Dedicated corporate & wedding customization via +91 97660 17917",
    ],
  },
  {
    id: "visit-store",
    heading: "Experience Freshness First-Hand at District Center",
    paragraphs: [
      "Visit International Hare Krishna Dryfruit at PLOT NO- 34, Near Bharat Petrol Pump, District Center, Chandrasekharpur, Bhubaneswar, Odisha 751016—open daily from 9:30 AM to 9:30 PM.",
      "Whether selecting 250g pouches for your home kitchen or commissioning 500 embossed Diwali hampers, our team welcomes you with warm hospitality and honest advice.",
    ],
  },
];

export const IHK_CONTACT_PULLQUOTE = {
  quote:
    "“Pure nutrition begins with honest sourcing—reach our Chandrasekharpur flagship store directly for home orders, festive wedding customization, or wholesale inquiries across Odisha.”",
  cite: "IHK DRYFRUITS · DISTRICT CENTER, CHANDRASEKHARPUR, BHUBANESWAR",
} as const;

export const IHK_CONTACT_SUBJECTS: readonly string[] = [
  "Retail Home Order Inquiry",
  "Festive & Wedding Gift Hampers",
  "Corporate & Bulk Wholesale Pricing",
  "Direct UAE Import Product Question",
  "Store Visit & Order Support",
];

export const IHK_FOOTER_GUARANTEES: readonly string[] = [
  "Free Shipping Over ₹1,000",
  "14-Day Quality Returns",
  "Free Festive Gift Wrapping",
];

export const IHK_FOOTER_COLUMNS = {
  products: [
    { label: "Premium Dry Fruits", href: "/gallery?category=dry-fruits" },
    { label: "Nutrient-Rich Seeds", href: "/gallery?category=seeds" },
    { label: "Antioxidant Berries", href: "/gallery?category=berries" },
    { label: "Ayurvedic Essentials", href: "/gallery?category=ayurvedic" },
    { label: "Festive Gift Packs", href: "/gallery?category=gift-packs" },
    { label: "Royal Medjool Showcase", href: "/product?item=uae-medjool-dates" },
  ],
  information: [
    { label: "About IHK Quality Process", href: "/about" },
    { label: "Retail & Bulk Inquiries", href: "/contact" },
    { label: "Direct UAE Import Catalog", href: "/gallery?q=UAE" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
} as const;
