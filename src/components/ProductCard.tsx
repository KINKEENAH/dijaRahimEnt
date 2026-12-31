import { Link } from "react-router-dom";
import { formatPrice, lowestPrice, type Product } from "../data/products";

export function Photo({ src, label, className = "" }: { src?: string; label: string; className?: string }) {
  return src ? (
    <img src={src} alt={label} className={`object-cover ${className}`} />
  ) : (
    <div className={`grid place-items-center bg-sand-light text-xs text-muted ${className}`}>{label}</div>
  );
}

export function StockBadge({ inStock }: { inStock: boolean }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${inStock ? "bg-brand-soft text-brand" : "bg-sand-light text-muted"}`}>
      {inStock ? "In stock" : "Out of stock"}
    </span>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const multi = product.sizes.length > 1;

  return (
    <Link to={`/products/${product.id}`} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <Photo src={product.images[0]} label="Product photo" className="aspect-4/3 w-full" />
      <div className="flex flex-1 flex-col p-3">
        <p className="text-xs text-muted">{product.categoryName}</p>
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-xs text-muted">{multi ? `${product.sizes.length} sizes available` : product.sizes[0].label}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="font-semibold">
            {multi && "From "}
            {formatPrice(lowestPrice(product))}
          </span>
          <StockBadge inStock={product.inStock} />
        </div>
      </div>
    </Link>
  );
}
