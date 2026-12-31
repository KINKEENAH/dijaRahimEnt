import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { lowestPrice } from "../data/products";
import { useCategories } from "../lib/useCategories";
import { useProducts } from "../lib/useProducts";

export default function Products() {
  const { products, loading, error } = useProducts();
  const { categories } = useCategories();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "all";
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const visible = products
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === "newest") return b.addedAt.localeCompare(a.addedAt);
      const diff = (lowestPrice(a) ?? 0) - (lowestPrice(b) ?? 0);
      return sort === "low" ? diff : -diff;
    });

  return (
    <section className="container-page py-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl">All products</h1>
          <p className="mt-2 text-sm text-muted">{loading ? "Loading…" : error || `${visible.length} items`}</p>
        </div>
        <div className="flex gap-2">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 py-2 text-sm md:w-64"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="rounded-xl border border-line bg-surface px-3 text-sm">
            <option value="newest">Newest</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="my-6 flex flex-wrap gap-2">
        {[{ id: "all", name: "All" }, ...categories].map((c) => (
          <button
            key={c.id}
            aria-pressed={category === c.id}
            onClick={() => setParams(c.id === "all" ? {} : { category: c.id })}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${category === c.id ? "border-brand bg-brand text-white" : "border-line bg-surface"}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {loading || error ? null : visible.length ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {visible.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">No products match. Try another name or category.</p>
      )}
    </section>
  );
}
