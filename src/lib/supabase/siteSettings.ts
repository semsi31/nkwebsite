import { fallbackSiteSettings } from "@/lib/contact";
import { createClient } from "@/lib/supabase/server";
import type { SiteSettingsInput } from "@/lib/validations/siteSettingsSchema";
import type { SiteSettings } from "@/types/siteSettings";

const SITE_SETTINGS_SELECT =
  "id,phone,whatsapp_phone,email,address,google_maps_url,instagram_url,updated_at";
const SITE_SETTINGS_ERROR_MESSAGE = "Site ayarları alınamadı.";
const SITE_SETTINGS_SAVE_ERROR_MESSAGE = "Site ayarları kaydedilemedi.";

function mergeWithFallback(settings: SiteSettings | null): SiteSettings {
  return {
    id: settings?.id ?? fallbackSiteSettings.id,
    phone: settings?.phone || fallbackSiteSettings.phone,
    whatsapp_phone: settings?.whatsapp_phone || fallbackSiteSettings.whatsapp_phone,
    email: settings?.email || fallbackSiteSettings.email,
    address: settings?.address || fallbackSiteSettings.address,
    google_maps_url: settings?.google_maps_url || fallbackSiteSettings.google_maps_url,
    instagram_url: settings?.instagram_url || fallbackSiteSettings.instagram_url,
    updated_at: settings?.updated_at ?? fallbackSiteSettings.updated_at
  };
}

export async function getAdminSiteSettings(): Promise<SiteSettings | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("site_settings")
    .select(SITE_SETTINGS_SELECT)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(SITE_SETTINGS_ERROR_MESSAGE);
  }

  return data as SiteSettings | null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const settings = await getAdminSiteSettings();

  return mergeWithFallback(settings);
}

export async function updateSiteSettings(data: SiteSettingsInput): Promise<SiteSettings> {
  const supabase = await createClient();
  const currentSettings = await getAdminSiteSettings();

  if (currentSettings?.id) {
    const { data: updatedSettings, error } = await supabase
      .from("site_settings")
      .update(data)
      .eq("id", currentSettings.id)
      .select(SITE_SETTINGS_SELECT)
      .single();

    if (error) {
      throw new Error(SITE_SETTINGS_SAVE_ERROR_MESSAGE);
    }

    return updatedSettings as SiteSettings;
  }

  const { data: createdSettings, error } = await supabase
    .from("site_settings")
    .insert(data)
    .select(SITE_SETTINGS_SELECT)
    .single();

  if (error) {
    throw new Error(SITE_SETTINGS_SAVE_ERROR_MESSAGE);
  }

  return createdSettings as SiteSettings;
}
