import watchPink from "../assets/watch-pink.jpg";
import watchWhite from "../assets/watch-white.jpg";
import shoe from "../assets/shoe.jpg";
import cream from "../assets/cream.jpg";
import necklace from "../assets/necklace.jpg";
import chair from "../assets/chair.jpg";

export const productsData = [
  {
    id: 1,
    name: "Apple Watch Series 9 Pink",
    images: [watchPink, watchPink, watchPink],
    price: 45,
    oldPrice: 76,
    stock: "2-3 Days",
    brand: "Clinic",
    code: "id-21",
    tags: "Cellphones",
    description: `
An aluminum Apple Watch Series 9 paired with the latest Sport Loop is carbon neutral.

• WHY APPLE WATCH SERIES 9 – Your essential companion for a healthy life.
• ADVANCED HEALTH FEATURES – ECG, sleep tracking, temperature sensing.
• FITNESS PARTNER – Advanced workout insights.
• SAFETY FEATURES – Fall Detection and Crash Detection.
• COMPATIBLE – Works seamlessly with Apple devices.
`,
  },
  {
    id: 2,
    name: "Apple Watch Series 9 White",
    images: [watchWhite],
    price: 70,
    oldPrice: 82,
    stock: "In Stock",
    brand: "Clinic",
    code: "id-22",
    tags: "Cellphones",
    description: "Premium Apple Watch Series 9 in white.",
  },
  {
    id: 3,
    name: "Black Rouge Lipstick Rose Velvet",
    images: [shoe],
    price: 67,
    oldPrice: 71,
    stock: "In Stock",
    brand: "Black Rouge",
    code: "id-23",
    tags: "Cosmetics",
    description: "Luxury lipstick with velvet finish.",
  },
  {
    id: 4,
    name: "Collagen Daily Face Moisturizer",
    images: [cream],
    price: 67,
    oldPrice: 79,
    stock: "In Stock",
    brand: "Loreal",
    code: "id-24",
    tags: "Skincare",
    description: "Daily collagen moisturizer for glowing skin.",
  },
  {
    id: 5,
    name: "Dainty Solitaire Swarovski Crystals",
    images: [necklace],
    price: 36,
    oldPrice: 49,
    stock: "In Stock",
    brand: "Swarovski",
    code: "id-25",
    tags: "Jewelry",
    description: "Elegant crystal necklace.",
  },
  {
    id: 6,
    name: "HomePop Upholstered Modern",
    images: [chair],
    price: 62,
    oldPrice: 79,
    stock: "In Stock",
    brand: "HomePop",
    code: "id-26",
    tags: "Furniture",
    description: "Modern upholstered chair.",
  },
];
