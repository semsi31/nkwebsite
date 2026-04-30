"use client";

import { useState, useTransition } from "react";
import type { ServiceActionState } from "@/app/admin/(protected)/services/actions";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { ServiceForm } from "@/components/admin/ServiceForm";
import type { ServiceFormValues } from "@/lib/validations/serviceSchema";
import type { Service } from "@/types/service";

type ServiceTableProps = {
  services: Service[];
  onCreate: (values: ServiceFormValues) => Promise<ServiceActionState>;
  onUpdate: (id: string, values: ServiceFormValues) => Promise<ServiceActionState>;
  onDelete: (id: string) => Promise<ServiceActionState>;
};

type DrawerMode = "create" | "edit";

function serviceToFormValues(service: Service): ServiceFormValues {
  return {
    title: service.title,
    slug: service.slug,
    short_description: service.short_description ?? "",
    description: service.description ?? "",
    image_url: service.image_url ?? "",
    icon_name: service.icon_name ?? "",
    sort_order: service.sort_order,
    is_active: service.is_active
  };
}

export function ServiceTable({ services, onCreate, onUpdate, onDelete }: ServiceTableProps) {
  const [drawerMode, setDrawerMode] = useState<DrawerMode | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isPending, startTransition] = useTransition();
  const editingService = services.find((service) => service.id === editingId);

  function closeDrawer() {
    setDrawerMode(null);
    setEditingId(null);
  }

  function showMessage(text: string, type: "success" | "error") {
    setMessage({ text, type });
  }

  function handleDelete(service: Service) {
    const confirmed = window.confirm(`${service.title} hizmetini silmek istiyor musunuz?`);

    if (!confirmed) {
      return;
    }

    setBusyId(service.id);

    startTransition(async () => {
      const result = await onDelete(service.id);
      setBusyId(null);
      showMessage(result.message, result.success ? "success" : "error");
    });
  }

  function handleToggleActive(service: Service) {
    setBusyId(service.id);

    startTransition(async () => {
      const result = await onUpdate(service.id, {
        ...serviceToFormValues(service),
        is_active: !service.is_active
      });
      setBusyId(null);
      showMessage(result.message, result.success ? "success" : "error");
    });
  }

  function handleMove(service: Service, targetOrder: number) {
    setBusyId(service.id);

    startTransition(async () => {
      const result = await onUpdate(service.id, {
        ...serviceToFormValues(service),
        sort_order: targetOrder
      });
      setBusyId(null);
      showMessage(result.message, result.success ? "success" : "error");
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Hizmet Listesi</h2>
          <p className="mt-1 text-sm text-slate-500">Hizmet kartlarını, görsellerini ve yayın durumunu yönetin.</p>
        </div>
        <button
          className="w-fit rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800"
          onClick={() => setDrawerMode("create")}
          type="button"
        >
          Yeni Hizmet Ekle
        </button>
      </div>

      {message ? (
        <p className={`rounded-xl px-4 py-3 text-sm ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.text}
        </p>
      ) : null}

      {services.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-white p-6 text-center text-sm text-slate-600">
          Henüz hizmet kaydı bulunmuyor. Yeni Hizmet Ekle butonuyla ilk kaydı oluşturabilirsiniz.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-cyan-50/70 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Hizmet</th>
                  <th className="px-4 py-3 font-semibold">Slug</th>
                  <th className="px-4 py-3 font-semibold">Sıralama</th>
                  <th className="px-4 py-3 font-semibold">Durum</th>
                  <th className="px-4 py-3 font-semibold">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {services.map((service, index) => (
                  <tr key={service.id} className="align-top transition hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-xs text-slate-500">
                          {service.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img alt={service.title} className="h-full w-full object-cover" src={service.image_url} />
                          ) : (
                            "Görsel"
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{service.title}</div>
                          {service.short_description ? (
                            <div className="mt-1 line-clamp-2 max-w-md text-slate-500">{service.short_description}</div>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{service.slug}</td>
                    <td className="px-4 py-3 text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="min-w-6 font-semibold text-slate-900">{service.sort_order}</span>
                        <div className="flex gap-1">
                          <button
                            aria-label={`${service.title} hizmetini yukarı taşı`}
                            className="rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            disabled={index === 0 || (isPending && busyId === service.id)}
                            onClick={() => handleMove(service, index)}
                            type="button"
                          >
                            ↑
                          </button>
                          <button
                            aria-label={`${service.title} hizmetini aşağı taşı`}
                            className="rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            disabled={index === services.length - 1 || (isPending && busyId === service.id)}
                            onClick={() => handleMove(service, index + 2)}
                            type="button"
                          >
                            ↓
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {service.is_active ? "Aktif" : "Pasif"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          onClick={() => {
                            setEditingId(service.id);
                            setDrawerMode("edit");
                          }}
                          type="button"
                        >
                          Düzenle
                        </button>
                        <button
                          className="rounded-lg border border-cyan-200 px-3 py-2 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={isPending && busyId === service.id}
                          onClick={() => handleToggleActive(service)}
                          type="button"
                        >
                          {service.is_active ? "Pasif Yap" : "Aktif Yap"}
                        </button>
                        <button
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={isPending && busyId === service.id}
                          onClick={() => handleDelete(service)}
                          type="button"
                        >
                          {isPending && busyId === service.id ? "İşleniyor..." : "Sil"}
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
        description="Hizmet içeriğini, görselini ve yayın durumunu düzenleyin."
        isOpen={drawerMode !== null}
        onClose={closeDrawer}
        title={drawerMode === "edit" ? "Hizmet Düzenle" : "Yeni Hizmet Ekle"}
      >
        {drawerMode === "edit" && editingService ? (
          <ServiceForm
            onCancel={closeDrawer}
            onSubmit={(values) => onUpdate(editingService.id, values)}
            onSuccess={(successMessage) => {
              closeDrawer();
              showMessage(successMessage, "success");
            }}
            service={editingService}
          />
        ) : (
          <ServiceForm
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
