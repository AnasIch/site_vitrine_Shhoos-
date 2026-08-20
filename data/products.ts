export interface Product {
  id: string;
  name: string;
  modelCode: string;
  category: "Nike Air" | "Jordan" | "Retro" | "Urban Tech";
  price: number;
  originalPrice?: number;
  isNew?: boolean;
  isPromo?: boolean;
  tag?: string;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  description: string;
  colors: { name: string; hex: string }[];
  sizes: number[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  avatar: string;
  quote: string;
  sneakerModel: string;
}

export const CATEGORIES = [
  { id: "all", name: "All Drops" },
  { id: "Nike Air", name: "Nike Air" },
  { id: "Jordan", name: "Jordan Series" },
  { id: "Retro", name: "Retro Classics" },
  { id: "Urban Tech", name: "Urban Tech" },
];

export const PRODUCTS: Product[] = [
  {
    id: "heenzy-omni-9",
    name: "OMNI 9 FLASH DROP",
    modelCode: "OM-9024-YEL",
    category: "Nike Air",
    price: 189,
    originalPrice: 240,
    isNew: true,
    isPromo: true,
    tag: "Flash Drop -25%",
    rating: 4.9,
    reviewCount: 142,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Engineered for relentless city movement. The Omni 9 Flash merges high-density responsive energy return with a ultra-lightweight breathable composite upper. Accentuated with bold structural framing and reflective night accents.",
    colors: [
      { name: "Neon Volt / Black", hex: "#E8FF3D" },
      { name: "Hyper Red / Dark", hex: "#FF2A2A" },
      { name: "Stealth Black", hex: "#111111" },
    ],
    sizes: [39, 40, 41, 42, 43, 44, 45, 46],
  },
  {
    id: "heenzy-phantom-v",
    name: "PHANTOM V MATRIX",
    modelCode: "PH-5011-BLK",
    category: "Urban Tech",
    price: 210,
    isNew: true,
    rating: 4.8,
    reviewCount: 98,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Futuristic monochrome architecture meet everyday cushioning. Featuring carbon-fiber inspired arch support and quick-lace lock system designed for rapid city transit.",
    colors: [
      { name: "Monochrome Black", hex: "#0D0D0D" },
      { name: "Titanium White", hex: "#FFFFFF" },
    ],
    sizes: [40, 41, 42, 43, 44, 45],
  },
  {
    id: "heenzy-retro-volt-90",
    name: "RETRO VOLT 90",
    modelCode: "RT-9088-WHT",
    category: "Retro",
    price: 175,
    rating: 4.7,
    reviewCount: 215,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "A homage to 90s street culture reimagined with modern ergonomic soles. Pastel pop accents paired with premium suede paneling for an unmatched lifestyle vibe.",
    colors: [
      { name: "Retro Teal & Volt", hex: "#8EE5D8" },
      { name: "Classic Chalk", hex: "#EAEAE6" },
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44],
  },
  {
    id: "heenzy-jordan-pulse-high",
    name: "JORDAN PULSE HIGH",
    modelCode: "JP-7009-RED",
    category: "Jordan",
    price: 240,
    isNew: true,
    rating: 5.0,
    reviewCount: 84,
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "High-cut ankle support coupled with supple full-grain leather. Iconic court aesthetic meets modern street luxury.",
    colors: [
      { name: "Crimson & Black", hex: "#990000" },
      { name: "Shadow Grey", hex: "#444444" },
    ],
    sizes: [41, 42, 43, 44, 45, 46],
  },
  {
    id: "heenzy-air-stealth-shadow",
    name: "AIR STEALTH SHADOW",
    modelCode: "AS-1022-SLV",
    category: "Nike Air",
    price: 165,
    rating: 4.6,
    reviewCount: 67,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Streamlined silhouette crafted for sleek, low-profile daily wear. Subtle reflective stitching illuminates under night lights.",
    colors: [
      { name: "Chalk White", hex: "#F5F5F5" },
      { name: "Obsidian", hex: "#1A1C20" },
    ],
    sizes: [39, 40, 41, 42, 43, 44],
  },
  {
    id: "heenzy-vortex-matrix-black",
    name: "VORTEX MATRIX BLACK",
    modelCode: "VX-4040-TRP",
    category: "Urban Tech",
    price: 195,
    rating: 4.8,
    reviewCount: 112,
    image: "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Triple black tactical design featuring water-repellent ripstop mesh and multi-terrain rubber lugs.",
    colors: [
      { name: "Pitch Black", hex: "#000000" },
      { name: "Gunmetal", hex: "#2C3539" },
    ],
    sizes: [40, 41, 42, 43, 44, 45],
  },
];

export const LIFESTYLE_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    caption: "STREET CULTURE 2026",
    alt: "Urban editorial model",
    aspect: "aspect-[3/4]",
  },
  {
    url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    caption: "NEON ACCENTS",
    alt: "Streetwear fashion pose",
    aspect: "aspect-[4/3]",
  },
  {
    url: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80",
    caption: "NIGHT RUNNER VIBES",
    alt: "Night cityscape fashion",
    aspect: "aspect-[3/4]",
  },
  {
    url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    caption: "HEENZY LAB CREW",
    alt: "Bold urban aesthetic shoot",
    aspect: "aspect-square",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    author: "Alexandre V.",
    role: "Sneakerhead & Creative Director",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    quote:
      "The comfort level on the Omni 9 Flash is unreal. First time I wore them on a 12-hour Tokyo shoot, zero fatigue. The neon yellow accents make every fit pop.",
    sneakerModel: "Omni 9 Flash Drop",
  },
  {
    id: "2",
    author: "Sarah K.",
    role: "Architect & Urban Runner",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    quote:
      "Heenzy nailed the editorial aesthetic while maintaining legit performance specs. Delivery was under 48 hours and packaging felt like opening art.",
    sneakerModel: "Phantom V Matrix",
  },
  {
    id: "3",
    author: "Marcus Chen",
    role: "Stylist",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    quote:
      "Retro Volt 90 is easily my drop of the year. The silhouette works seamlessly with oversized denim and tailored pants alike.",
    sneakerModel: "Retro Volt 90",
  },
];
