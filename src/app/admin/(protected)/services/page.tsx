import {
  createServiceAction,
  deleteServiceAction,
  updateServiceAction
} from "@/app/admin/(protected)/services/actions";
import { ServiceTable } from "@/components/admin/ServiceTable";
import { getAdminServices } from "@/lib/supabase/services";
import type { Service } from "@/types/service";

async function loadServices(): Promise<Service[]> {
  try {
    return await getAdminServices();
  } catch {
    return [];
  }
}

export default async function AdminServicesPage() {
  const services = await loadServices();

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">Hizmetler</h2>
        <p className="mt-2 text-sm text-slate-600">
          Public Hizmetlerimiz sayfasında gösterilecek hizmetleri, görselleri ve sıralamayı buradan yönetin.
        </p>
      </div>

      <ServiceTable
        onCreate={createServiceAction}
        onDelete={deleteServiceAction}
        onUpdate={updateServiceAction}
        services={services}
      />
    </section>
  );
}
