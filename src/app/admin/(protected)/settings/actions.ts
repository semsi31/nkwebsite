"use server";

import { revalidatePath } from "next/cache";
import { updateSiteSettings } from "@/lib/supabase/siteSettings";
import {
  normalizedSiteSettingsSchema,
  type SiteSettingsFormValues
} from "@/lib/validations/siteSettingsSchema";

export type SiteSettingsActionState = {
  success: boolean;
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
    await updateSiteSettings(parsed.data);
    revalidatePath("/admin/settings");
    revalidatePath("/");
    revalidatePath("/iletisim");
    revalidatePath("/katalog");

    return { success: true, message: "Site ayarları başarıyla güncellendi." };
  } catch {
    return { success: false, message: SAVE_ERROR_MESSAGE };
  }
}
