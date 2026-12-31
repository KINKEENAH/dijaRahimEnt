import { formatPrice, shop, type Product, type Size } from "../data/products";

export const whatsappLink = (message = `Hello ${shop.name},`) =>
  `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`;

export const orderMessage = (product: Product, size: Size, quantity: number) =>
  `Hello ${shop.name}, I'd like to order ${quantity} × ${product.name} (${[size.label, size.unit].filter(Boolean).join(", ")}) at ${formatPrice(size.price)} each.`;
