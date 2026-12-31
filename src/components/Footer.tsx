import { Link } from "react-router-dom";
import { shop } from "../data/products";
import { whatsappLink } from "../lib/whatsapp";

export default function Footer() {
  return (
    <>
      <footer className="mt-20 bg-ink text-cream/75">
        <div className="container-page grid gap-8 py-12 text-sm sm:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-xl text-cream">{shop.name}</p>
            <p className="mt-2 max-w-xs">Provisions, packaging bags and packaging bottles in all sizes.</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-cream">Shop</h3>
            <Link to="/products">Products</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-cream">Visit</h3>
            <p>{shop.address}</p>
            <p>{shop.hours}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-cream">Talk to us</h3>
            <p>{shop.phone}</p>
            <p>{shop.whatsappDisplay}</p>
          </div>
        </div>
        <p className="container-page border-t border-cream/15 py-6 text-xs">© 2026 {shop.name}</p>
      </footer>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-30 grid size-13 place-items-center rounded-full bg-brand text-white shadow-lg"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z" />
        </svg>
      </a>
    </>
  );
}