"use client";

import { useMemo, useState, useTransition } from "react";
import type { ProductActionState } from "@/app/admin/(protected)/products/actions";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { ProductForm } from "@/components/admin/ProductForm";
import type { ProductFormValues } from "@/lib/validations/productSchema";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

type ProductTableProps = {
  products: Product[];
  activeCategories: Category[];
  onCreate: (values: ProductFormValues) => Promise<ProductActionState>;
  onUpdate: (id: string, values: ProductFormValues) => Promise<ProductActionState>;
  onDelete: (id: string) => Promise<ProductActionState>;
};

type DrawerMode = "create" | "edit";
type StatusFilter = "all" | "active" | "inactive" | "catalog";

export function ProductTable({ products, activeCategories, onCreate, onUpdate, onDelete }: ProductTableProps) {
  const [drawerMode, setDrawerMode] = useState<DrawerMode | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isPending, startTransition] = useTransition();
  const categoryNames = useMemo(() => new Map(activeCategories.map((category) => [category.id, category.name])), [activeCategories]);
  const editingProduct = products.find((product) => product.id === editingId);
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase("tr-TR");

    return products.filter((product) => {
      const matchesSearch = !query || product.name.toLocaleLowerCase("tr-TR").includes(query);
      const matchesCategory = categoryFilter === "all" || product.category_id === categoryFilter;
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && product.is_active) ||
        (statusFilter === "inactive" && !product.is_active) ||
        (statusFilter === "catalog" && product.show_in_catalog);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [categoryFilter, products, searchQuery, statusFilter]);

  function closeDrawer() {
    setDrawerMode(null);
    setEditingId(null);
  }

  function showMessage(text: string, type: "success" | "error") {
    setMessage({ text, type });
  }

  function handleDelete(product: Product) {
    const confirmed = window.confirm(`${product.name} ürününü silmek istiyor musunuz?`);

    if (!confirmed) {
      return;
    }

    setDeletingId(product.id);

    startTransition(async () => {
      const result = await onDelete(product.id);
      setDeletingId(null);
      showMessage(result.message, result.success ? "success" : "error");
    });
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-950">Ürün Listesi</h2>
            <p className="mt-1 text-sm text-slate-500">Ürünleri arayın, filtreleyin ve hızlıca düzenleyin.</p>
          </div>
          <button
            className="w-fit rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={activeCategories.length === 0}
            onClick={() => setDrawerMode("create")}
            type="button"
          >
            Yeni Ürün Ekle
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <input
            className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Ürün ara"
            value={searchQuery}
          />
          <select
            className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
            onChange={(event) => setCategoryFilter(event.target.value)}
            value={categoryFilter}
          >
            <option value="all">Tüm kategoriler</option>
            {activeCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <select
            className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
            onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
            value={statusFilter}
          >
            <option value="all">Tüm durumlar</option>
            <option value="active">Aktif ürünler</option>
            <option value="inactive">Pasif ürünler</option>
            <option value="catalog">Katalogda gösterilenler</option>
          </select>
        </div>
        {activeCategories.length === 0 ? (
          <p className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Ürün eklemek için önce aktif bir kategori oluşturmalısınız.
          </p>
        ) : null}
      </div>

      {message ? (
        <p className={`rounded-xl px-4 py-3 text-sm ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.text}
        </p>
      ) : null}

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-white p-6 text-center text-sm text-slate-600">
          Gösterilecek ürün bulunmuyor.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-cyan-50/70 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Ürün</th>
                  <th className="px-4 py-3 font-semibold">Kategori</th>
                  <th className="px-4 py-3 font-semibold">Durum</th>
                  <th className="px-4 py-3 font-semibold">Katalog</th>
                  <th className="px-4 py-3 font-semibold">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="align-top transition hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-xs text-slate-500">
                          {product.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img alt={product.name} className="h-full w-full object-cover" src={product.image_url} />
                          ) : (
                            "Görsel"
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{product.name}</div>
                          {product.description.trim() ? (
                            <div className="mt-1 line-clamp-2 max-w-xs text-slate-500">{product.description}</div>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{categoryNames.get(product.category_id) ?? "Kategori bulunamadı"}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {product.is_active ? "Aktif" : "Pasif"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {product.show_in_catalog ? "Göster" : "Gizle"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          onClick={() => {
                            setEditingId(product.id);
                            setDrawerMode("edit");
                          }}
                          type="button"
                        >
                          Düzenle
                        </button>
                        <button
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={isPending && deletingId === product.id}
                          onClick={() => handleDelete(product)}
                          type="button"
                        >
                          {isPending && deletingId === product.id ? "Siliniyor..." : "Sil"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminDrawer
        description="Ürün bilgilerini düzenleyin ve kaydedin."
        isOpen={drawerMode !== null}
        onClose={closeDrawer}
        title={drawerMode === "edit" ? "Ürün Düzenle" : "Yeni Ürün Ekle"}
      >
        {drawerMode === "edit" && editingProduct ? (
          <ProductForm
            activeCategories={activeCategories}
            onCancel={closeDrawer}
            onSubmit={(values) => onUpdate(editingProduct.id, values)}
            onSuccess={(successMessage) => {
              closeDrawer();
              showMessage(successMessage, "success");
            }}
            product={editingProduct}
          />
        ) : (
          <ProductForm
            activeCategories={activeCategories}
            onCancel={closeDrawer}
            onSubmit={onCreate}
            onSuccess={(successMessage) => {
              closeDrawer();
              showMessage(successMessage, "success");
            }}
          />
        )}
      </AdminDrawer>
    </div>
  );
}
