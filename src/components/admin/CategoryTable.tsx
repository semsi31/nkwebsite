"use client";

import { useState, useTransition } from "react";
import type { CategoryActionState } from "@/app/admin/(protected)/categories/actions";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { CategoryForm } from "@/components/admin/CategoryForm";
import type { CategoryFormValues } from "@/lib/validations/categorySchema";
import type { Category } from "@/types/category";

type CategoryTableProps = {
  categories: Category[];
  onCreate: (values: CategoryFormValues) => Promise<CategoryActionState>;
  onUpdate: (id: string, values: CategoryFormValues) => Promise<CategoryActionState>;
  onDelete: (id: string) => Promise<CategoryActionState>;
};

type DrawerMode = "create" | "edit";

export function CategoryTable({ categories, onCreate, onUpdate, onDelete }: CategoryTableProps) {
  const [drawerMode, setDrawerMode] = useState<DrawerMode | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isPending, startTransition] = useTransition();
  const editingCategory = categories.find((category) => category.id === editingId);

  function closeDrawer() {
    setDrawerMode(null);
    setEditingId(null);
  }

  function showMessage(text: string, type: "success" | "error") {
    setMessage({ text, type });
  }

  function handleDelete(category: Category) {
    const confirmed = window.confirm(`${category.name} kategorisini silmek istiyor musunuz?`);

    if (!confirmed) {
      return;
    }

    setDeletingId(category.id);

    startTransition(async () => {
      const result = await onDelete(category.id);
      setDeletingId(null);
      showMessage(result.message, result.success ? "success" : "error");
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Kategori Listesi</h2>
          <p className="mt-1 text-sm text-slate-500">Ürün menüsünde kullanılan kategorileri yönetin.</p>
        </div>
        <button
          className="w-fit rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800"
          onClick={() => setDrawerMode("create")}
          type="button"
        >
          Yeni Kategori Ekle
        </button>
      </div>

      {message ? (
        <p className={`rounded-xl px-4 py-3 text-sm ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.text}
        </p>
      ) : null}

      {categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-white p-6 text-center text-sm text-slate-600">
          Henüz kategori bulunmuyor.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-cyan-50/70 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Kategori</th>
                  <th className="px-4 py-3 font-semibold">Slug</th>
                  <th className="px-4 py-3 font-semibold">Durum</th>
                  <th className="px-4 py-3 font-semibold">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {categories.map((category) => (
                  <tr key={category.id} className="align-top transition hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{category.name}</div>
                      {category.description ? <div className="mt-1 line-clamp-2 max-w-xs text-slate-500">{category.description}</div> : null}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{category.slug}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {category.is_active ? "Aktif" : "Pasif"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          onClick={() => {
                            setEditingId(category.id);
                            setDrawerMode("edit");
                          }}
                          type="button"
                        >
                          Düzenle
                        </button>
                        <button
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={isPending && deletingId === category.id}
                          onClick={() => handleDelete(category)}
                          type="button"
                        >
                          {isPending && deletingId === category.id ? "Siliniyor..." : "Sil"}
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
        description="Kategori bilgilerini düzenleyin ve kaydedin."
        isOpen={drawerMode !== null}
        onClose={closeDrawer}
        title={drawerMode === "edit" ? "Kategori Düzenle" : "Yeni Kategori Ekle"}
      >
        {drawerMode === "edit" && editingCategory ? (
          <CategoryForm
            category={editingCategory}
            onCancel={closeDrawer}
            onSubmit={(values) => onUpdate(editingCategory.id, values)}
            onSuccess={(successMessage) => {
              closeDrawer();
              showMessage(successMessage, "success");
            }}
          />
        ) : (
          <CategoryForm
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
