import { Link } from "react-router-dom";
import ProductCard, { Photo } from "../components/ProductCard";
import VisitShop from "../components/VisitShop";
import { shop } from "../data/products";
import { whatsappLink } from "../lib/whatsapp";
import { useProducts } from "../lib/useProducts";
import { useCategories } from "../lib/useCategories";

const steps = [
  ["Browse what's in stock", "See prices and availability before you order."],
  [
    'Tap "Order on WhatsApp"',
    "Your order message is written for you. Just press send.",
  ],
  [
    "Confirm, pay and collect",
    "We confirm your order in the chat and arrange payment and pickup with you.",
  ],
];

export default function Home() {
  const { products } = useProducts();
  const newest = products.slice(0, 4);

  const { categories } = useCategories();

  return (
    <>
      <section className="container-page grid items-center gap-10 py-8 md:grid-cols-2 md:py-16">
        <div>
          <p className="text-sm font-semibold text-brand">{shop.area}</p>
          <h1 className="mt-3 text-4xl leading-tight md:text-5xl">
            Provisions and packaging in every size.
          </h1>
          <p className="mt-5 max-w-md text-muted">
            Everyday provisions, plus packaging bags and bottles in all sizes.
            See what's in stock, then order on WhatsApp.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link to="/products" className="btn btn-primary">
              Shop products
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <Photo
          src="/images/shop-front.png"
          label="Shop front"
          className="order-first aspect-4/3 w-full rounded-2xl md:order-0"
        />
      </section>

      <section className="container-page py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl">Shop by category</h2>
          <Link to="/products" className="text-sm font-semibold text-brand">
            All products →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/products?category=${c.id}`}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-2 md:flex-col md:items-stretch"
            >
              <Photo
                src={`/images/${c.id}.png`}
                label={c.name}
                className="size-18 rounded-xl md:h-36 md:w-full"
              />
              <div className="flex flex-1 items-end justify-between px-1">
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-xs text-muted">{c.note}</p>
                </div>
                <span className="text-xs font-semibold text-muted">
                  Browse →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl">New arrivals</h2>
          <Link to="/products" className="text-sm font-semibold text-brand">
            See more →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {newest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <div className="rounded-2xl border border-line bg-surface p-6 md:p-10">
          <h2 className="text-3xl">How ordering works</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span className="font-serif text-3xl text-brand">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <VisitShop />
    </>
  );
}
