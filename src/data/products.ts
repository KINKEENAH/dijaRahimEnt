// Replace the bracketed placeholders and null prices with real shop details.
export const shop = {
  name: "Dija Rahim Enterprise",
  area: "Mpraeso, Mpraeso station",
  address: "Mpraeso station, under the traffic light",
  hours: "Mondays to sundays. 8am to 9pm",
  phone: "0249678961",
  whatsappDisplay: "0249678961",
  whatsapp: "233249678961", // digits only, with country code, no "+"
};

export const categories = [
  { id: "provisions", name: "Provisions", note: "Everyday essentials" },
  { id: "bags", name: "Packaging bags", note: "All sizes" },
  { id: "bottles", name: "Packaging bottles", note: "All sizes" },
] as const;

export type CategoryId = string;

export interface Size {
  label: string;
  price: number | null;
  unit?: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  categoryName?: string;
  description: string;
  sizes: Size[]; // provisions usually have one "pack size"
  inStock: boolean;
  images: string[]; // e.g. ["/images/bag-1.jpg"], files go in public/images
  addedAt: string; // YYYY-MM-DD
}

const sizes = (): Size[] => [1, 2, 3, 4].map((n) => ({ label: `[Size ${n}]`, price: null }));

const make = (id: string, name: string, category: CategoryId, inStock = true): Product => ({
  id,
  name,
  category,
  inStock,
  description: "[Short description: material, colour, what it's used for.]",
  sizes: category === "provisions" ? [{ label: "[Pack size]", price: null }] : sizes(),
  images: [],
  addedAt: "2026-12-01",
});

export const products: Product[] = [
  make("bag-1", "Packaging bag", "bags"),
  make("bottle-1", "Packaging bottle", "bottles"),
  make("provision-1", "[Provision item]", "provisions", false),
  make("provision-2", "[Provision item]", "provisions"),
];

export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)!.name;

export const lowestPrice = (p: Product): number | null => {
  const prices = p.sizes.flatMap((s) => (s.price === null ? [] : [s.price]));
  return prices.length ? Math.min(...prices) : null;
};

export const formatPrice = (price: number | null) =>
  `GH₵ ${price === null ? "[price]" : price.toFixed(2)}`;