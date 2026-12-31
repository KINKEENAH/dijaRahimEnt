import { useCallback, useEffect, useState } from "react";
import type { Product } from "../data/products";
import { supabase } from "./supabase";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    const { data, error } = await supabase.from("products").select("*, categories(name)").order("added_at", { ascending: false });
    if (error) setError("Couldn't load products. Check your connection and refresh.");
    else {
      setError("");
      setProducts(data.map((r) => ({ ...r, inStock: r.in_stock, addedAt: r.added_at, categoryName: r.categories?.name })));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { products, loading, error, reload };
}
