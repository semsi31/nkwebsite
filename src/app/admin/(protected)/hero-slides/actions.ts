"use server";

import { revalidatePath } from "next/cache";
import {
  createHeroSlide,
  deleteHeroSlide,
  updateHeroSlide
} from "@/lib/supabase/heroSlides";
import {
  normalizedHeroSlideSchema,
  type HeroSlideFormValues
} from "@/lib/validations/heroSlideSchema";

export type HeroSlideActionState = {
  success: boolean;
  message: string;
};

const VALIDATION_ERROR_MESSAGE = "Lütfen slider bilgilerini kontrol edin.";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return VALIDATION_ERROR_MESSAGE;
}

function revalidateHeroSlidePaths() {
  revalidatePath("/");
  revalidatePath("/admin/hero-slides");
}

export async function createHeroSlideAction(
  values: HeroSlideFormValues
): Promise<HeroSlideActionState> {
  const parsed = normalizedHeroSlideSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await createHeroSlide(parsed.data);
    revalidateHeroSlidePaths();

    return { success: true, message: "Slider başarıyla oluşturuldu." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function updateHeroSlideAction(
  id: string,
  values: HeroSlideFormValues
): Promise<HeroSlideActionState> {
  const parsed = normalizedHeroSlideSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await updateHeroSlide(id, parsed.data);
    revalidateHeroSlidePaths();

    return { success: true, message: "Slider başarıyla güncellendi." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function deleteHeroSlideAction(id: string): Promise<HeroSlideActionState> {
  try {
    await deleteHeroSlide(id);
    revalidateHeroSlidePaths();

    return { success: true, message: "Slider başarıyla silindi." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}
