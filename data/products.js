const products = [
  {
    id: 1,
    slug: "satin-midi-dress",
    name: "Satin Midi Dress",
    category: "Dresses",
    price: 2499,
    oldPrice: 2999,

    image: "/images/products/satin-midi-dress-01.webp",

    images: [
      "/images/products/satin-midi-dress-01.webp",
      "/images/products/satin-midi-dress-02.webp",
    ],

    imageAlt: "LUNÉ satin midi dress",

    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Ivory"],

    description:
      "A fluid satin midi dress designed with a clean silhouette and effortless movement. Perfect for evenings, dinners and elevated everyday dressing.",

    details: [
      "Soft satin finish",
      "Midi length",
      "Relaxed silhouette",
      "Adjustable straps",
      "Dry clean recommended",
    ],

    featured: true,
    newArrival: true,
  },

  {
    id: 2,
    slug: "linen-coord-set",
    name: "Linen Co-ord Set",
    category: "Co-ords",
    price: 2999,
    oldPrice: 3499,

    image: "/images/products/linen-coord-01.webp",

    images: [
      "/images/products/linen-coord-01.webp",
      "/images/products/linen-coord-02.webp",
    ],

    imageAlt: "LUNÉ linen co-ord set",

    sizes: ["XS", "S", "M", "L"],
    colors: ["Sand", "White"],

    description:
      "A relaxed two-piece set crafted for effortless styling. Lightweight, breathable and designed for warm days.",

    details: [
      "Linen blend fabric",
      "Relaxed fit",
      "Two-piece set",
      "Button closure",
      "Machine wash cold",
    ],

    featured: true,
    newArrival: true,
  },

  {
    id: 3,
    slug: "tailored-blazer",
    name: "Tailored Blazer",
    category: "Outerwear",
    price: 3499,
    oldPrice: 3999,

    image: "/images/products/tailored-blazer-01.webp",

    images: [
      "/images/products/tailored-blazer-01.webp",
      "/images/products/tailored-blazer-02.webp",
    ],

    imageAlt: "LUNÉ tailored blazer",

    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Stone"],

    description:
      "A structured tailored blazer with a clean profile. Designed to layer effortlessly over dresses, tops and everyday essentials.",

    details: [
      "Structured tailoring",
      "Single-breasted",
      "Relaxed shoulder",
      "Front pockets",
      "Dry clean only",
    ],

    featured: true,
    newArrival: true,
  },

  {
    id: 4,
    slug: "pleated-skirt",
    name: "Pleated Skirt",
    category: "Bottoms",
    price: 1999,
    oldPrice: 2499,

    image: "/images/products/pleated-skirt-01.webp",

    images: [
      "/images/products/pleated-skirt-01.webp",
      "/images/products/pleated-skirt-02.webp",
    ],

    imageAlt: "LUNÉ pleated skirt",

    sizes: ["XS", "S", "M", "L"],
    colors: ["Cream", "Charcoal"],

    description:
      "A fluid pleated skirt with a soft drape and timeless silhouette. Easy to style from day to evening.",

    details: [
      "Fine pleating",
      "High waist",
      "Midi length",
      "Invisible side zip",
      "Hand wash recommended",
    ],

    featured: true,
    newArrival: true,
  },

  {
    id: 5,
    slug: "minimal-knit-top",
    name: "Minimal Knit Top",
    category: "Tops",
    price: 1499,
    oldPrice: 1799,

    image: "/images/products/knit-top-01.webp",

    images: [
      "/images/products/knit-top-01.webp",
      "/images/products/knit-top-02.webp",
    ],

    imageAlt: "LUNÉ minimal knit top",

    sizes: ["XS", "S", "M", "L"],
    colors: ["Ivory", "Black"],

    description:
      "A soft everyday knit with a clean neckline and slim silhouette. Designed to become a wardrobe essential.",

    details: [
      "Soft knit",
      "Slim fit",
      "Stretch fabric",
      "Round neckline",
      "Machine wash cold",
    ],

    featured: false,
    newArrival: true,
  },

  {
    id: 6,
    slug: "wide-leg-trousers",
    name: "Wide Leg Trousers",
    category: "Bottoms",
    price: 2299,
    oldPrice: 2799,

    image: "/images/products/wide-leg-trousers-01.webp",

    images: [
      "/images/products/wide-leg-trousers-01.webp",
      "/images/products/wide-leg-trousers-02.webp",
    ],

    imageAlt: "LUNÉ wide leg trousers",

    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Taupe"],

    description:
      "Wide-leg trousers with a high waist and fluid movement. A versatile foundation for everyday dressing.",

    details: [
      "High rise",
      "Wide leg",
      "Side pockets",
      "Zip fastening",
      "Dry clean recommended",
    ],

    featured: false,
    newArrival: true,
  },

  {
    id: 7,
    slug: "structured-handbag",
    name: "Structured Handbag",
    category: "Accessories",
    price: 2499,
    oldPrice: 2999,

    image: "/images/products/structured-handbag-01.webp",

    images: [
      "/images/products/structured-handbag-01.webp",
      "/images/products/structured-handbag-02.webp",
    ],

    imageAlt: "LUNÉ structured handbag",

    sizes: ["One Size"],
    colors: ["Black", "Tan"],

    description:
      "A structured everyday handbag with a refined silhouette and versatile proportions.",

    details: [
      "Structured shape",
      "Top handle",
      "Adjustable strap",
      "Interior pocket",
      "Synthetic leather",
    ],

    featured: false,
    newArrival: false,
  },

  {
    id: 8,
    slug: "silk-slip-dress",
    name: "Silk Slip Dress",
    category: "Dresses",
    price: 3299,
    oldPrice: 3799,

    image: "/images/products/silk-slip-dress-01.webp",

    images: [
      "/images/products/silk-slip-dress-01.webp",
      "/images/products/silk-slip-dress-02.webp",
    ],

    imageAlt: "LUNÉ silk slip dress",

    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Black"],

    description:
      "An elegant slip silhouette designed with delicate straps and a fluid finish.",

    details: [
      "Silk-touch fabric",
      "Bias cut",
      "Midi length",
      "Adjustable straps",
      "Dry clean only",
    ],

    featured: false,
    newArrival: false,
  },
];

export default products;