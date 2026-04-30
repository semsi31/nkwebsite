import { HeaderClient } from "@/components/layout/HeaderClient";
import { getActiveCategories } from "@/lib/supabase/categories";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { Category } from "@/types/category";
import type { SiteSettings } from "@/types/siteSettings";

async function loadCategories(): Promise<Category[]> {
  try {
    return await getActiveCategories();
  } catch {
    return [];
  }
}

async function loadSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await getSiteSettings();
  } catch {
    return null;
  }
}

export async function Header() {
  const [categories, settings] = await Promise.all([loadCategories(), loadSiteSettings()]);

  return (
    <HeaderClient
      categories={categories}
      logoUrl={settings?.logo_url}
      phone={settings?.phone}
      whatsappPhone={settings?.whatsapp_phone}
    />
  );
}
