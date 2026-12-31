import { useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";
import type { Category } from "../lib/useCategories";

const field = "w-full rounded-xl border border-line bg-surface px-4 py-2 text-sm";

export default function CategoryManager({ categories, reload }: { categories: Category[]; reload: () => Promise<void> }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const f = new FormData(formElement);
    const name = String(f.get("name")).trim();
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const file = f.get("photo") as File;
    if (!id) return setMessage("Enter a category name.");

    setBusy(true);
    let image: string | null = null;
    if (file.size) {
      const path = `${crypto.randomUUID()}.${file.name.split(".").pop()}`;
      const bucket = supabase.storage.from("product-images");
      const { error } = await bucket.upload(path, file);
      if (error) {
        setBusy(false);
        return setMessage(`Couldn't upload photo: ${error.message}`);
      }
      image = bucket.getPublicUrl(path).data.publicUrl;
    }
    const { error } = await supabase.from("categories").insert({ id, name, note: String(f.get("note")), image });
    setBusy(false);
    if (error) return setMessage(`Couldn't add: ${error.message}`);
    formElement.reset();
    setMessage("Category added.");
    await reload();
  }

  async function remove(c: Category) {
    if (!confirm(`Delete the ${c.name} category?`)) return;
    const { error } = await supabase.from("categories").delete().eq("id", c.id).select().single();
    setMessage(error ? "Couldn't delete. Move or delete its products first." : "Category deleted.");
    await reload();
  }

  return (
    <section className="space-y-3">
      <h2 className="text-2xl">Categories</h2>
      <ul className="divide-y divide-line">
        {categories.map((c) => (
          <li key={c.id} className="flex justify-between py-2 text-sm">
            {c.name}
            <button onClick={() => remove(c)} className="text-red-700">Delete</button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="space-y-2">
        <input name="name" required placeholder="New category name" className={field} />
        <input name="note" placeholder="Short note, e.g. All sizes" className={field} />
        <input name="photo" type="file" accept="image/*" aria-label="Category photo" className={field} />
        <button disabled={busy} className="btn btn-outline w-full">{busy ? "Adding…" : "Add category"}</button>
        <p role="status" className="text-sm">{message}</p>
      </form>
    </section>
  );
}
