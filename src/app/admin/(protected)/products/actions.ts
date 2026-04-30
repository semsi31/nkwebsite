"use server";

import { revalidatePath } from "next/cache";
import { createProduct, deleteProduct, updateProduct } from "@/lib/supabase/products";
import { ensureUniqueProductSlug } from "@/lib/supabase/slugUniqueness";
import { normalizedProductSchema, type ProductFormValues } from "@/lib/validations/productSchema";

export type ProductActionState = {
  success: boolean;
  message: string;
};

const VALIDATION_ERROR_MESSAGE = "Lütfen ürün bilgilerini kontrol edin.";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return VALIDATION_ERROR_MESSAGE;
}

function revalidateProductPaths() {
  revalidatePath("/admin/products");
  revalidatePath("/urunler");
  revalidatePath("/katalog");
}

export async function createProductAction(values: ProductFormValues): Promise<ProductActionState> {
  const parsed = normalizedProductSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await ensureUniqueProductSlug(parsed.data.slug);
    await createProduct(parsed.data);
    revalidateProductPaths();

    return { success: true, message: "Ürün başarıyla oluşturuldu." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function updateProductAction(
  id: string,
  values: ProductFormValues
): Promise<ProductActionState> {
  const parsed = normalizedProductSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await ensureUniqueProductSlug(parsed.data.slug, id);
    await updateProduct(id, parsed.data);
    revalidateProductPaths();

    return { success: true, message: "Ürün başarıyla güncellendi." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function deleteProductAction(id: string): Promise<ProductActionState> {
  try {
    await deleteProduct(id);
    revalidateProductPaths();

    return { success: true, message: "Ürün başarıyla silindi." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}
