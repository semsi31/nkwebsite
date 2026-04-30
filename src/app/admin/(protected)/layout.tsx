import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { createClient } from "@/lib/supabase/server";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { SiteSettings } from "@/types/siteSettings";

async function loadAdminSettings(): Promise<SiteSettings | null> {
  try {
    return await getSiteSettings();
  } catch {
    return null;
  }
}

export default async function ProtectedAdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const settings = await loadAdminSettings();

  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[15rem_1fr]">
      <AdminSidebar logoUrl={settings?.logo_url} />
      <div className="min-w-0">
        <AdminTopbar />
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:py-6">{children}</div>
      </div>
    </div>
  );
}
