import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard, { Photo, StockBadge } from "../components/ProductCard";
import { formatPrice, type Product } from "../data/products";
import { orderMessage, whatsappLink } from "../lib/whatsapp";
import { useProducts } from "../lib/useProducts";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();
  const product = products.find((p) => p.id === id);

  if (loading || error)
    return <p className="container-page py-20">{error || "Loading…"}</p>;

  if (!product) {
    return (
      <div className="container-page py-20">
        <p>We couldn't find that product.</p>
        <Link to="/products" className="btn btn-primary mt-4">
          See all products
        </Link>
      </div>
    );
  }
  // The key resets size and quantity when you move to another product
  return <Details key={product.id} product={product} products={products} />;
}

function Details({
  product,
  products,
}: {
  product: Product;
  products: Product[];
}) {
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [image, setImage] = useState(0);
  const message = orderMessage(product, size, quantity);

  return (
    <div className="container-page py-6">
      <nav className="mb-6 text-xs text-muted">
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{" "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <Photo
            src={product.images[image]}
            label="Main product photo"
            className="aspect-square w-full rounded-2xl"
          />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setImage(i)}
                aria-label={`Photo ${i + 1}`}
                className={`overflow-hidden rounded-xl border-2 ${i === image ? "border-brand" : "border-transparent"}`}
              >
                <img
                  src={src}
                  alt=""
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted">
            {product.categoryName}
          </p>
          <h1 className="mt-2 text-4xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold">
              {formatPrice(size.price)}
            </span>
            <StockBadge inStock={product.inStock} />
          </div>
          <p className="mt-4 border-b border-line pb-5 text-sm text-muted">
            {product.description}
          </p>

          <h2 className="mt-5 mb-2 font-sans text-sm font-semibold">Size</h2>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s.label + s.unit}
                aria-pressed={s === size}
                onClick={() => setSize(s)}
                className={`rounded-xl border bg-surface px-4 py-2 text-sm font-semibold ${s === size ? "border-brand" : "border-line"}`}
              >
                {s.label} {s.unit && `(${s.unit})`}
              </button>
            ))}
          </div>

          <h2 className="mt-5 mb-2 font-sans text-sm font-semibold">
            Quantity
          </h2>
          <div className="inline-flex items-center rounded-xl border border-line bg-surface">
            <button
              className="px-4 py-2"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="w-10 text-center font-semibold">{quantity}</span>
            <button
              className="px-4 py-2"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>

          {product.inStock ? (
            <>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-6 w-full"
              >
                Order on WhatsApp
              </a>
              <div className="mt-3 rounded-xl border border-line bg-surface p-4 text-sm">
                <p className="text-xs font-semibold text-muted">
                  Message that opens in WhatsApp
                </p>
                <p className="mt-1">{message}</p>
              </div>
              <p className="mt-4 text-xs text-muted">
                We confirm your order, payment and pickup with you in the chat.
              </p>
            </>
          ) : (
            <a
              href={whatsappLink(
                `Hello, when will ${product.name} be back in stock?`,
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline mt-6 w-full"
            >
              Ask when it's back
            </a>
          )}
        </div>
      </div>

      <h2 className="mt-16 mb-6 text-3xl">You may also like</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {products
          .filter((p) => p.id !== product.id)
          .slice(0, 4)
          .map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
    </div>
  );
}
