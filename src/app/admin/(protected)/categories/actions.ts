"use server";

import { revalidatePath } from "next/cache";
import {
  CATEGORY_HAS_PRODUCTS_MESSAGE,
  createCategory,
  deleteCategory,
  updateCategory
} from "@/lib/supabase/categories";
import { ensureUniqueCategorySlug } from "@/lib/supabase/slugUniqueness";
import { normalizedCategorySchema, type CategoryFormValues } from "@/lib/validations/categorySchema";

export type CategoryActionState = {
  success: boolean;
  message: string;
};

const VALIDATION_ERROR_MESSAGE = "Lütfen kategori bilgilerini kontrol edin.";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return VALIDATION_ERROR_MESSAGE;
}

export async function createCategoryAction(
  values: CategoryFormValues
): Promise<CategoryActionState> {
  const parsed = normalizedCategorySchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await ensureUniqueCategorySlug(parsed.data.slug);
    await createCategory(parsed.data);
    revalidatePath("/admin/categories");
    revalidatePath("/urunler");

    return { success: true, message: "Kategori başarıyla oluşturuldu." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function updateCategoryAction(
  id: string,
  values: CategoryFormValues
): Promise<CategoryActionState> {
  const parsed = normalizedCategorySchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await ensureUniqueCategorySlug(parsed.data.slug, id);
    await updateCategory(id, parsed.data);
    revalidatePath("/admin/categories");
    revalidatePath("/urunler");

    return { success: true, message: "Kategori başarıyla güncellendi." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function deleteCategoryAction(id: string): Promise<CategoryActionState> {
  try {
    await deleteCategory(id);
    revalidatePath("/admin/categories");
    revalidatePath("/urunler");

    return { success: true, message: "Kategori başarıyla silindi." };
  } catch (error) {
    const message = getErrorMessage(error);

    return {
      success: false,
      message: message || CATEGORY_HAS_PRODUCTS_MESSAGE
    };
  }
}
