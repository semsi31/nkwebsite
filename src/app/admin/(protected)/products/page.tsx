import { ProductTable } from "@/components/admin/ProductTable";
import { getActiveCategories } from "@/lib/supabase/categories";
import { getAdminProducts } from "@/lib/supabase/products";
import {
  createProductAction,
  deleteProductAction,
  updateProductAction
} from "@/app/admin/(protected)/products/actions";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

async function loadProducts(): Promise<Product[]> {
  try {
    return await getAdminProducts();
  } catch {
    return [];
  }
}

async function loadActiveCategories(): Promise<Category[]> {
  try {
    return await getActiveCategories();
  } catch {
    return [];
  }
}

export default async function AdminProductsPage() {
  const [products, activeCategories] = await Promise.all([loadProducts(), loadActiveCategories()]);

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">Ürünler</h2>
        <p className="mt-2 text-sm text-slate-600">
          Public ürün listesi ve katalog görünürlüğünü yönetecek ürün kayıtlarını buradan düzenleyin.
        </p>
      </div>

      <ProductTable
        activeCategories={activeCategories}
        onCreate={createProductAction}
        onDelete={deleteProductAction}
        onUpdate={updateProductAction}
        products={products}
      />
    </section>
  );
}
