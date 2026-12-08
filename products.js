const DEFAULT_COLORS = ["Noir", "Beige", "Marron", "Bordeaux", "Bleu marine"];
const DEFAULT_SIZES = ["M", "L", "XL", "XXL", "XXXL"];

const MASILYA_COLORS_FR = [
  "Olive Beige",
  "Sable Marron",
  "Sable Olive",
  "Sable Bordeaux",
  "Sable Bleu marine",
  "Bordeaux Gris",
  "Bordeaux Noir",
  "Noir Gris",
  "Noir Bordeaux",
  "Blanc Gris",
  "Blanc Bleu marine",
  "Blanc Noir"
];

// ضع أسماء ملفات صور كل لون هنا بالترتيب نفسه (12 صورة أو اترك "" للون الذي لم ترفع صورته بعد)
const MASILYA_COLOR_IMAGES = [
  "AEA118ED-F205-49AA-A050-8343F7330186.png", // 1. Olive Beige / زيتي بيج
  "", // 2. Sable Marron / رملي مارو
  "", // 3. Sable Olive / رملي زيتي
  "", // 4. Sable Bordeaux / رملي كرونة
  "", // 5. Sable Bleu marine / رملي بلومارين
  "", // 6. Bordeaux Gris / كرونة رمادي
  "9EDC053E-8E01-4713-90F6-4CCAAF3B982C.png", // 7. Bordeaux Noir / كرونة أسود
  "", // 8. Noir Gris / أسود رمادي
  "F9910045-4C9A-450C-B6AA-167DE7E7BBA9.png", // 9. Noir Bordeaux / أسود كرونة
  "", // 10. Blanc Gris / أبيض رمادي
  "", // 11. Blanc Bleu marine / أبيض بلومارين
  ""  // 12. Blanc Noir / أبيض أسود
];

const AZNAG_PRODUCTS = [
  {
    id: 1,
    name: "JUPE YARA",
    category: "Jupe",
    price: 220,
    image: "EB98DD17-77E3-4509-B69B-3A00C98DC49F.png",
    images: [
      "EB98DD17-77E3-4509-B69B-3A00C98DC49F.png",
      "0B882A45-B5B8-43AF-AC86-1FD4AF94FB65.png",
      "A6B72847-559F-423B-A23C-3198E53F38C1.png",
      "A5C63900-F439-4D63-B10B-FCC3DDDAB4F3.png",
      "F724338D-50A8-4A5E-9953-FBDD78F9E7DD.png"
    ],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 2,
    name: "ENSEMBLE MASILYA",
    category: "Ensemble",
    price: 250,
    image: "AEA118ED-F205-49AA-A050-8343F7330186.png",
    images: ["AEA118ED-F205-49AA-A050-8343F7330186.png"],
    colorImages: MASILYA_COLOR_IMAGES,
    colors: MASILYA_COLORS_FR,
    sizes: DEFAULT_SIZES
  },
  {
    id: 3,
    name: "ENSEMBLE YARA",
    category: "Ensemble",
    price: 300,
    image: "EFE99354-D6E5-4553-A14A-DA5EA138824C.png",
    images: ["EFE99354-D6E5-4553-A14A-DA5EA138824C.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 4,
    name: "ENSEMBLE TELLA",
    category: "Ensemble",
    price: 300,
    image: "CB6DE3D6-F1A6-4917-9AD2-5017F93A3EC3.png",
    images: ["CB6DE3D6-F1A6-4917-9AD2-5017F93A3EC3.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 5,
    name: "ENSEMBLE SAMAR",
    category: "Ensemble",
    price: 300,
    image: "",
    images: [],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 6,
    name: "ROBE ATENA",
    category: "Robe",
    price: 229,
    image: "1B177F75-2A58-4EDF-AD90-F327C324F5F9.png",
    images: ["1B177F75-2A58-4EDF-AD90-F327C324F5F9.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 7,
    name: "ROBE SILIN",
    category: "Robe",
    price: 229,
    image: "BFA9E12B-E5BC-4DE1-BC1A-5B51FA070ADC.png",
    images: ["BFA9E12B-E5BC-4DE1-BC1A-5B51FA070ADC.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 8,
    name: "ROBE SIRIN",
    category: "Robe",
    price: 229,
    image: "F51335A2-4DBD-47F7-9D58-CDE7CEFCFE2B.png",
    images: ["F51335A2-4DBD-47F7-9D58-CDE7CEFCFE2B.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 9,
    name: "ROBE NATIR",
    category: "Robe",
    price: 229,
    image: "CF2E4DDA-BA03-49D5-BE42-AFFE3BB1CDC1.png",
    images: ["CF2E4DDA-BA03-49D5-BE42-AFFE3BB1CDC1.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 10,
    name: "ABAYA ASSIL",
    category: "Abaya",
    price: 259,
    image: "34BCB05A-6ABB-406D-9A93-EED87305706F.png",
    images: ["34BCB05A-6ABB-406D-9A93-EED87305706F.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 11,
    name: "ABAYA TINASS",
    category: "Abaya",
    price: 259,
    image: "",
    images: [],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 12,
    name: "ABAYA ASILL",
    category: "Abaya",
    price: 259,
    image: "",
    images: [],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  }
];
