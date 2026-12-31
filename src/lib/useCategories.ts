import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

export interface Category {
  id: string;
  name: string;
  note: string;
  image: string | null;
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

  const reload = useCallback(async () => {
    const { data } = await supabase.from("categories").select("*").order("created_at");
    if (data) setCategories(data);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { categories, reload };
}
