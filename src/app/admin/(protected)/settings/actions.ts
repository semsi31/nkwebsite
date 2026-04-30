"use server";

import { revalidatePath } from "next/cache";
import { updateSiteSettings } from "@/lib/supabase/siteSettings";
import {
  normalizedSiteSettingsSchema,
  type SiteSettingsFormValues
} from "@/lib/validations/siteSettingsSchema";
import type { SiteSettings } from "@/types/siteSettings";

export type SiteSettingsActionState =
  | {
      success: true;
      message: string;
      settings: SiteSettings;
    }
  | {
      success: false;
      message: string;
    };

const VALIDATION_ERROR_MESSAGE = "Lütfen ayar bilgilerini kontrol edin.";
const SAVE_ERROR_MESSAGE = "Site ayarları kaydedilemedi.";

export async function updateSiteSettingsAction(
  values: SiteSettingsFormValues
): Promise<SiteSettingsActionState> {
  const parsed = normalizedSiteSettingsSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    const settings = await updateSiteSettings(parsed.data);

    revalidatePath("/admin/settings");
    revalidatePath("/admin", "layout");
    revalidatePath("/", "layout");
    revalidatePath("/iletisim");
    revalidatePath("/katalog");

    return { success: true, message: "Ayarlar kaydedildi", settings };
  } catch {
    return { success: false, message: SAVE_ERROR_MESSAGE };
  }
}
