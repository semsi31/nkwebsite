"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { HeroSlideActionState } from "@/app/admin/(protected)/hero-slides/actions";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { HeroSlideForm } from "@/components/admin/HeroSlideForm";
import type { HeroSlideFormValues } from "@/lib/validations/heroSlideSchema";
import type { HeroSlide } from "@/types/heroSlide";

type HeroSlideTableProps = {
  heroSlides: HeroSlide[];
  nextSortOrder: number;
  onCreate: (values: HeroSlideFormValues) => Promise<HeroSlideActionState>;
  onUpdate: (id: string, values: HeroSlideFormValues) => Promise<HeroSlideActionState>;
  onDelete: (id: string) => Promise<HeroSlideActionState>;
};

type DrawerMode = "create" | "edit";

export function HeroSlideTable({ heroSlides, nextSortOrder, onCreate, onUpdate, onDelete }: HeroSlideTableProps) {
  const router = useRouter();
  const [drawerMode, setDrawerMode] = useState<DrawerMode | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isPending, startTransition] = useTransition();
  const editingSlide = heroSlides.find((slide) => slide.id === editingId);

  function closeDrawer() {
    setDrawerMode(null);
    setEditingId(null);
  }

  function showMessage(text: string, type: "success" | "error") {
    setMessage({ text, type });
  }

  function handleDelete(heroSlide: HeroSlide) {
    const confirmed = window.confirm(`${heroSlide.title} slider kaydını silmek istiyor musunuz?`);

    if (!confirmed) {
      return;
    }

    setDeletingId(heroSlide.id);

    startTransition(async () => {
      const result = await onDelete(heroSlide.id);
      setDeletingId(null);
      showMessage(result.message, result.success ? "success" : "error");
      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Slider Listesi</h2>
          <p className="mt-1 text-sm text-slate-500">Ana sayfada gösterilen slider kayıtlarını yönetin.</p>
        </div>
        <button
          className="w-fit rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800"
          onClick={() => setDrawerMode("create")}
          type="button"
        >
          Yeni Slider Ekle
        </button>
      </div>

      {message ? (
        <p className={`rounded-xl px-4 py-3 text-sm ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.text}
        </p>
      ) : null}

      {heroSlides.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-white p-6 text-center text-sm text-slate-600">
          Henüz slider kaydı bulunmuyor. Yeni Slider Ekle butonuyla ilk kaydı oluşturabilirsiniz.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-cyan-50/70 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Slider</th>
                  <th className="px-4 py-3 font-semibold">Sıralama</th>
                  <th className="px-4 py-3 font-semibold">Durum</th>
                  <th className="px-4 py-3 font-semibold">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {heroSlides.map((heroSlide) => (
                  <tr key={heroSlide.id} className="align-top transition hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <div className="flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-xs text-slate-500">
                          {heroSlide.background_image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img alt={heroSlide.title} className="h-full w-full object-cover" src={heroSlide.background_image_url} />
                          ) : (
                            "Görsel"
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{heroSlide.title}</div>
                          {heroSlide.description ? <div className="mt-1 line-clamp-2 max-w-md text-slate-500">{heroSlide.description}</div> : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{heroSlide.sort_order}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {heroSlide.is_active ? "Aktif" : "Pasif"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          onClick={() => {
                            setEditingId(heroSlide.id);
                            setDrawerMode("edit");
                          }}
                          type="button"
                        >
                          Düzenle
                        </button>
                        <button
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={isPending && deletingId === heroSlide.id}
                          onClick={() => handleDelete(heroSlide)}
                          type="button"
                        >
                          {isPending && deletingId === heroSlide.id ? "Siliniyor..." : "Sil"}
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
        description="Slider içeriğini düzenleyin ve kaydedin."
        isOpen={drawerMode !== null}
        onClose={closeDrawer}
        title={drawerMode === "edit" ? "Slider Düzenle" : "Yeni Slider Ekle"}
      >
        {drawerMode === "edit" && editingSlide ? (
          <HeroSlideForm
            heroSlide={editingSlide}
            onCancel={closeDrawer}
            onSubmit={(values) => onUpdate(editingSlide.id, values)}
            onSuccess={(successMessage) => {
              closeDrawer();
              showMessage(successMessage, "success");
              router.refresh();
            }}
          />
        ) : (
          <HeroSlideForm
            nextSortOrder={nextSortOrder}
            onCancel={closeDrawer}
            onSubmit={onCreate}
            onSuccess={(successMessage) => {
              closeDrawer();
              showMessage(successMessage, "success");
              router.refresh();
            }}
          />
        )}
      </AdminDrawer>
    </div>
  );
}
