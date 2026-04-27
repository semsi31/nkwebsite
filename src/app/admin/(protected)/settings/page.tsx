import { updateSiteSettingsAction } from "@/app/admin/(protected)/settings/actions";
import { SiteSettingsForm } from "@/components/admin/SiteSettingsForm";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { SiteSettings } from "@/types/siteSettings";

async function loadSettings(): Promise<SiteSettings> {
  return getSiteSettings();
}

export default async function AdminSettingsPage() {
  const settings = await loadSettings();

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">Ayarlar</h2>
        <p className="mt-2 text-sm text-slate-600">
          Telefon, WhatsApp, e-posta ve harita bilgilerini buradan yönetin.
        </p>
      </div>

      <SiteSettingsForm onSubmit={updateSiteSettingsAction} settings={settings} />
    </section>
  );
}
