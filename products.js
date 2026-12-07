const DEFAULT_COLORS = ["Noir", "Beige", "Marron", "Bordeaux", "Bleu marine"];
const DEFAULT_SIZES = ["M", "L", "XL", "XXL", "XXXL"];

const AZNAG_PRODUCTS = [
  {
    id: 1,
    name: "JUPE YARA",
    category: "Jupe",
    price: 219,
    image: "17D82810-9A59-4267-A8AE-1D41626D9A11.jpeg",
    images: [
      "11CC1FAD-426A-4741-8E4D-F6626BFC63B0.png",
      "17D82810-9A59-4267-A8AE-1D41626D9A11.jpeg",
      "647E7162-6CD1-4659-A6E2-C490EC3190C6.jpeg",
      "D04ABE0A-FA3B-4C27-96F4-4CC8EC4B890C.png",
      "F724338D-50A8-4A5E-9953-FBDD78F9E7DD.png"
    ],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 2,
    name: "ENSEMBLE MASILYA",
    category: "Ensemble",
    price: 249,
    image: "EA27D91D-C49E-4355-B6DF-A96654927B04.png",
    images: ["EA27D91D-C49E-4355-B6DF-A96654927B04.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 3,
    name: "ENSEMBLE YARA",
    category: "Ensemble",
    price: 249,
    image: "EFE99354-D6E5-4553-A14A-DA5EA138824C.png",
    images: ["EFE99354-D6E5-4553-A14A-DA5EA138824C.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 4,
    name: "ENSEMBLE TELLA",
    category: "Ensemble",
    price: 249,
    image: "1F5D8C4A-3EDB-496C-A3E6-9FAF543463B3.png",
    images: ["1F5D8C4A-3EDB-496C-A3E6-9FAF543463B3.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 5,
    name: "ENSEMBLE SAMAR",
    category: "Ensemble",
    price: 249,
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
    image: "CF2E4DDA-BA03-49D5-BE42-AFFE3BB1CDC1.png",
    images: ["CF2E4DDA-BA03-49D5-BE42-AFFE3BB1CDC1.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 7,
    name: "ROBE SILIN",
    category: "Robe",
    price: 229,
    image: "8FFAF661-AFC5-4173-A3C8-B8B32FE88E35.png",
    images: ["8FFAF661-AFC5-4173-A3C8-B8B32FE88E35.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 8,
    name: "ROBE SIRIN",
    category: "Robe",
    price: 229,
    image: "E742AAF8-C548-451C-ACA6-C7EA8AD12AEA.png",
    images: ["E742AAF8-C548-451C-ACA6-C7EA8AD12AEA.png"],
    colors: DEFAULT_COLORS,
    sizes: DEFAULT_SIZES
  },
  {
    id: 9,
    name: "ROBE NATIR",
    category: "Robe",
    price: 229,
    image: "8f8c10e7-be8d-4fad-b07b-0edfada0065a.jpeg",
    images: ["8f8c10e7-be8d-4fad-b07b-0edfada0065a.jpeg"],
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

window.products = AZNAG_PRODUCTS;
