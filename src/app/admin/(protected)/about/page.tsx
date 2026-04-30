import { upsertAboutPageAction } from "@/app/admin/(protected)/about/actions";
import { AboutForm } from "@/components/admin/AboutForm";
import { getAdminAboutPage } from "@/lib/supabase/aboutPage";
import type { AboutPageRow } from "@/types/aboutPage";

export default async function AdminAboutPage() {
  let loadError: string | null = null;
  let initialRow: AboutPageRow | null = null;

  try {
    initialRow = await getAdminAboutPage();
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Hakkımızda içeriği yüklenemedi.";
  }

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">Hakkımızda</h2>
        <p className="mt-2 text-sm text-slate-600">
          Public Hakkımızda sayfasında gösterilecek içerikleri buradan yönetin.
        </p>
      </div>

      <AboutForm initialRow={initialRow} loadError={loadError} onSubmit={upsertAboutPageAction} />
    </section>
  );
}
