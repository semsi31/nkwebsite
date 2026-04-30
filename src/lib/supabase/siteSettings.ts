import { fallbackSiteSettings } from "@/lib/contact";
import { createClient } from "@/lib/supabase/server";
import type { SiteSettingsInput } from "@/lib/validations/siteSettingsSchema";
import type { SiteSettings } from "@/types/siteSettings";

const SITE_SETTINGS_SELECT =
  "id,phone,whatsapp_phone,email,address,google_maps_url,google_maps_embed_url,instagram_url,logo_url,updated_at";
const SITE_SETTINGS_ERROR_MESSAGE = "Site ayarları alınamadı.";
const SITE_SETTINGS_SAVE_ERROR_MESSAGE = "Site ayarları kaydedilemedi.";

type SiteSettingsQueryError = {
  code?: string;
  message?: string;
};

function mergeWithFallback(settings: SiteSettings | null): SiteSettings {
  return {
    id: settings?.id ?? fallbackSiteSettings.id,
    phone: settings?.phone || fallbackSiteSettings.phone,
    whatsapp_phone: settings?.whatsapp_phone || fallbackSiteSettings.whatsapp_phone,
    email: settings?.email || fallbackSiteSettings.email,
    address: settings?.address || fallbackSiteSettings.address,
    google_maps_url: settings?.google_maps_url || fallbackSiteSettings.google_maps_url,
    google_maps_embed_url: settings?.google_maps_embed_url || fallbackSiteSettings.google_maps_embed_url,
    instagram_url: settings?.instagram_url || fallbackSiteSettings.instagram_url,
    logo_url: settings?.logo_url || fallbackSiteSettings.logo_url,
    updated_at: settings?.updated_at ?? fallbackSiteSettings.updated_at
  };
}

function isMissingColumnError(error: SiteSettingsQueryError): boolean {
  const message = error.message?.toLowerCase() ?? "";

  return error.code === "PGRST204" || message.includes("column");
}

function normalizeSiteSettings(settings: Partial<SiteSettings> | null): SiteSettings | null {
  if (!settings) {
    return null;
  }

  return {
    id: settings.id ?? null,
    phone: settings.phone ?? null,
    whatsapp_phone: settings.whatsapp_phone ?? null,
    email: settings.email ?? null,
    address: settings.address ?? null,
    google_maps_url: settings.google_maps_url ?? null,
    google_maps_embed_url: settings.google_maps_embed_url ?? null,
    instagram_url: settings.instagram_url ?? null,
    logo_url: settings.logo_url ?? null,
    updated_at: settings.updated_at ?? null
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

  if (!error) {
    return normalizeSiteSettings(data as Partial<SiteSettings> | null);
  }

  if (isMissingColumnError(error)) {
    throw new Error("site_settings.logo_url kolonu bulunamadı. Supabase schema.sql migration'ını çalıştırın.");
  }

  throw new Error(SITE_SETTINGS_ERROR_MESSAGE);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const settings = await getAdminSiteSettings();

    return mergeWithFallback(settings);
  } catch {
    return fallbackSiteSettings;
  }
}

export async function updateSiteSettings(data: SiteSettingsInput): Promise<SiteSettings> {
  const supabase = await createClient();
  const currentSettings = await getAdminSiteSettings();

  const result = currentSettings?.id
    ? await supabase
        .from("site_settings")
        .update(data)
        .eq("id", currentSettings.id)
        .select(SITE_SETTINGS_SELECT)
        .single()
    : await supabase
        .from("site_settings")
        .insert(data)
        .select(SITE_SETTINGS_SELECT)
        .single();

  if (result.error) {
    if (isMissingColumnError(result.error)) {
      throw new Error("site_settings.logo_url kolonu bulunamadı. Supabase schema.sql migration'ını çalıştırın.");
    }

    throw new Error(SITE_SETTINGS_SAVE_ERROR_MESSAGE);
  }

  const refreshedSettings = await getAdminSiteSettings();

  return mergeWithFallback(refreshedSettings ?? normalizeSiteSettings(result.data as Partial<SiteSettings> | null));
}
