import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import CategoryManager from "../components/CategoryManager";
import { type Product } from "../data/products";
import { supabase } from "../lib/supabase";
import { useCategories } from "../lib/useCategories";
import { useProducts } from "../lib/useProducts";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-2 text-sm";

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, s) =>
      setSession(s),
    );
    return () => data.subscription.unsubscribe();
  }, []);

  return session ? <Dashboard /> : <Login />;
}

function Login() {
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(f.get("email")),
      password: String(f.get("password")),
    });
    setError(error?.message ?? "");
  }

  return (
    <form
      onSubmit={submit}
      className="container-page max-w-sm! space-y-3 py-16"
    >
      <h1 className="text-3xl">Staff login</h1>
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        className={field}
      />
      <input
        name="password"
        type="password"
        required
        placeholder="Password"
        className={field}
      />
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button className="btn btn-primary w-full">Log in</button>
    </form>
  );
}

const blank = {
  id: "",
  name: "",
  category: "",
  description: "",
  sizes: [{ label: "", price: "", unit: "" }],
  inStock: true,
  images: [] as string[],
};

function Dashboard() {
  const { products, error, reload } = useProducts();
  const { categories, reload: reloadCategories } = useCategories();
  const [form, setForm] = useState(blank);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const edit = (p: Product) => {
    setForm({
      ...p,
      sizes: p.sizes.map((s) => ({
        label: s.label,
        price: s.price?.toString() ?? "",
        unit: s.unit ?? "",
      })),
    });
    setFiles([]);
    setMessage("");
    window.scrollTo({ top: 0 });
  };

  const setSize = (i: number, key: "label" | "price" | "unit", value: string) =>
    setForm({
      ...form,
      sizes: form.sizes.map((s, n) => (n === i ? { ...s, [key]: value } : s)),
    });

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    setBusy(true);
    setMessage("");
    try {
      const images = [...form.images];
      for (const file of files) {
        const path = `${crypto.randomUUID()}.${file.name.split(".").pop()}`;
        const bucket = supabase.storage.from("product-images");
        const { error } = await bucket.upload(path, file);
        if (error) throw error;
        images.push(bucket.getPublicUrl(path).data.publicUrl);
      }
      const row = {
        name: form.name.trim(),
        category: form.category || categories[0]?.id,
        description: form.description,
        sizes: form.sizes.map((s) => ({
          label: s.label,
          unit: s.unit.trim(),
          price: s.price === "" ? null : Number(s.price),
        })),
        in_stock: form.inStock,
        images,
      };
      const table = supabase.from("products");
      const query = form.id
        ? table.update(row).eq("id", form.id)
        : table.insert(row);
      const { error } = await query.select().single();
      if (error) throw error;
      setForm(blank);
      setFiles([]);
      formElement.reset();
      setMessage("Product saved.");
      await reload();
    } catch (err) {
      setMessage(`Couldn't save: ${(err as Error).message}`);
    }
    setBusy(false);
  }

  async function toggleStock(p: Product) {
    const { error } = await supabase
      .from("products")
      .update({ in_stock: !p.inStock })
      .eq("id", p.id)
      .select()
      .single();
    setMessage(error ? `Couldn't update: ${error.message}` : "");
    await reload();
  }

  async function remove(p: Product) {
    if (!confirm(`Delete ${p.name}?`)) return;
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", p.id)
      .select()
      .single();
    setMessage(
      error ? `Couldn't delete: ${error.message}` : "Product deleted.",
    );
    await reload();
  }

  return (
    <div className="container-page grid items-start gap-10 py-10 md:grid-cols-2">
      <form onSubmit={save} className="space-y-3">
        <h1 className="text-3xl">{form.id ? "Edit product" : "Add product"}</h1>
        <input
          required
          placeholder="Product name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={field}
        />
        <select
          aria-label="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className={field}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={field}
        />

        {form.sizes.map((s, i) => (
          <div key={i} className="flex gap-2">
            <input
              required
              placeholder="Size or pack"
              value={s.label}
              onChange={(e) => setSize(i, "label", e.target.value)}
              className={field}
            />
            <input
              placeholder="Unit, e.g. dozen"
              value={s.unit}
              onChange={(e) => setSize(i, "unit", e.target.value)}
              className={field}
            />
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Price GH₵"
              value={s.price}
              onChange={(e) => setSize(i, "price", e.target.value)}
              className={field}
            />
            {form.sizes.length > 1 && (
              <button
                type="button"
                aria-label="Remove size"
                onClick={() =>
                  setForm({
                    ...form,
                    sizes: form.sizes.filter((_, n) => n !== i),
                  })
                }
              >
                ✕
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          className="text-sm font-semibold text-brand"
          onClick={() =>
            setForm({
              ...form,
              sizes: [...form.sizes, { label: "", price: "", unit: "" }],
            })
          }
        >
          + Add size
        </button>

        <div className="flex flex-wrap gap-2">
          {form.images.map((src) => (
            <button
              key={src}
              type="button"
              title="Remove photo"
              onClick={() =>
                setForm({
                  ...form,
                  images: form.images.filter((x) => x !== src),
                })
              }
              className="relative"
            >
              <img
                src={src}
                alt="Remove photo"
                className="size-16 rounded-lg object-cover"
              />
              <span className="absolute top-0 right-1 text-white drop-shadow">
                ✕
              </span>
            </button>
          ))}
        </div>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setFiles([...(e.target.files ?? [])])}
          className={field}
        />
        <label className="flex gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.inStock}
            onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
          />{" "}
          In stock
        </label>
        <button disabled={busy} className="btn btn-primary w-full">
          {busy ? "Saving…" : "Save product"}
        </button>
        {form.id && (
          <button
            type="button"
            className="btn btn-outline w-full"
            onClick={() => {
              setForm(blank);
              setFiles([]);
            }}
          >
            Cancel editing
          </button>
        )}
        <p role="status" className="text-sm">
          {message || error}
        </p>
      </form>

      <div className="space-y-10">
        <div>
          <div className="mb-4 flex justify-between">
            <h2 className="text-2xl">Products ({products.length})</h2>
            <button
              className="text-sm underline"
              onClick={() => supabase.auth.signOut()}
            >
              Log out
            </button>
          </div>
          <ul className="divide-y divide-line">
            {products.map((p) => (
              <li
                key={p.id}
                className="flex flex-wrap items-center gap-3 py-3 text-sm"
              >
                <span className="flex-1 font-semibold">{p.name}</span>
                <button
                  onClick={() => toggleStock(p)}
                  className="rounded-full border border-line px-3 py-1"
                >
                  {p.inStock ? "In stock" : "Out of stock"}
                </button>
                <button onClick={() => edit(p)} className="text-brand">
                  Edit
                </button>
                <button onClick={() => remove(p)} className="text-red-700">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
        <CategoryManager categories={categories} reload={reloadCategories} />
      </div>
    </div>
  );
}
