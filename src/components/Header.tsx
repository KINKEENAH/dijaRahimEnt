import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { shop } from "../data/products";
import { whatsappLink } from "../lib/whatsapp";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-line">
      <div className="container-page flex h-18 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-serif text-lg font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-brand text-sm text-white">DR</span>
          {shop.name}
        </Link>

        <button className="text-2xl md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-18 z-20 flex-col gap-4 border-b border-line bg-cream p-4 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `border-b-2 pb-1 text-sm ${isActive ? "border-brand" : "border-transparent text-muted"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-primary hidden py-2 md:inline-flex">
          WhatsApp us
        </a>
      </div>
    </header>
  );
}