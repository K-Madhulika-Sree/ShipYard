export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  material: string;
  color: string;
  icon: string;
};

export const products: Product[] = [
  {
    id: "field-notebook",
    name: "Field Notebook",
    price: 18,
    category: "Stationery",
    description:
      "A dependable everyday notebook with smooth, recycled pages and a lay-flat binding.",
    material: "Recycled paper",
    color: "#e5d6b7",
    icon: "▤",
  },
  {
    id: "tide-ceramic-mug",
    name: "Tide Ceramic Mug",
    price: 32,
    category: "Kitchen",
    description:
      "A hand-finished stoneware mug, shaped for slow mornings and a comfortable hold.",
    material: "Glazed stoneware",
    color: "#b7c8c0",
    icon: "☕",
  },
  {
    id: "canvas-market-tote",
    name: "Canvas Market Tote",
    price: 36,
    category: "Bags",
    description:
      "A roomy, sturdy tote for market finds, daily essentials, and everything in between.",
    material: "Organic cotton canvas",
    color: "#d8c6ae",
    icon: "▱",
  },
  {
    id: "coast-water-bottle",
    name: "Coast Water Bottle",
    price: 42,
    category: "Travel",
    description:
      "A double-wall bottle that keeps your drink just right from the first sip to the last.",
    material: "Recycled stainless steel",
    color: "#a9bdc2",
    icon: "♧",
  },
  {
    id: "cedar-desk-tray",
    name: "Cedar Desk Tray",
    price: 28,
    category: "Workspace",
    description:
      "A simple catch-all that keeps keys, clips, and small everyday things in their place.",
    material: "Responsibly sourced cedar",
    color: "#c89f7b",
    icon: "▱",
  },
  {
    id: "soft-knit-throw",
    name: "Soft Knit Throw",
    price: 78,
    category: "Home",
    description:
      "A lightweight, textured throw made for the sofa, a cool evening, or a quiet afternoon.",
    material: "Recycled cotton blend",
    color: "#c2b9c9",
    icon: "▦",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
