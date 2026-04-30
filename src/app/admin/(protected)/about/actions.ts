"use server";

import { revalidatePath } from "next/cache";
import { upsertAboutPage } from "@/lib/supabase/aboutPage";
import { aboutPageSchema, type AboutPageFormValues } from "@/lib/validations/aboutPageSchema";
import type { AboutPageRow } from "@/types/aboutPage";

export type AboutPageActionState =
  | {
      success: true;
      message: string;
      row: AboutPageRow;
    }
  | {
      success: false;
      message: string;
    };

const VALIDATION_ERROR_MESSAGE = "Lütfen formu kontrol edin. Ana başlık zorunludur.";
const SAVE_ERROR_MESSAGE = "Hakkımızda içeriği kaydedilemedi. Lütfen tekrar deneyin.";

export async function upsertAboutPageAction(values: AboutPageFormValues): Promise<AboutPageActionState> {
  const parsed = aboutPageSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    const row = await upsertAboutPage(parsed.data);

    revalidatePath("/admin/about");
    revalidatePath("/hakkimizda");

    return { success: true, message: "Hakkımızda içeriği kaydedildi.", row };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : SAVE_ERROR_MESSAGE
    };
  }
}
