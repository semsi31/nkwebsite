import { HeaderClient } from "@/components/layout/HeaderClient";
import { getActiveCategories } from "@/lib/supabase/categories";
import type { Category } from "@/types/category";

async function loadCategories(): Promise<Category[]> {
  try {
    return await getActiveCategories();
  } catch {
    return [];
  }
}

export async function Header() {
  const categories = await loadCategories();

  return <HeaderClient categories={categories} />;
}
