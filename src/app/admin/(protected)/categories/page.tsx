import { CategoryTable } from "@/components/admin/CategoryTable";
import { getAdminCategories } from "@/lib/supabase/categories";
import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction
} from "@/app/admin/(protected)/categories/actions";
import type { Category } from "@/types/category";

async function loadCategories(): Promise<Category[]> {
  try {
    return await getAdminCategories();
  } catch {
    return [];
  }
}

export default async function AdminCategoriesPage() {
  const categories = await loadCategories();

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">Kategoriler</h2>
        <p className="mt-2 text-sm text-slate-600">
          Public ürün menüsünde kullanılacak kategorileri buradan yönetin.
        </p>
      </div>

      <CategoryTable
        categories={categories}
        onCreate={createCategoryAction}
        onDelete={deleteCategoryAction}
        onUpdate={updateCategoryAction}
      />
    </section>
  );
}
