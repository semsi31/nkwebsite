import { createClient } from "@/lib/supabase/server";
import { deleteServerImageFromPublicUrl } from "@/lib/supabase/serverStorage";
import { CATEGORY_SLUG_CONFLICT_MESSAGE, isSlugUniqueConstraintError } from "@/lib/supabase/slugUniqueness";
import type { CategoryInput } from "@/lib/validations/categorySchema";
import type { Category } from "@/types/category";

const CATEGORY_IMAGE_BUCKET = "category-images";
const CATEGORY_SELECT = "id,name,slug,description,image_url,sort_order,is_active,created_at,updated_at";
const CATEGORY_ERROR_MESSAGE = "Kategori bilgileri alınamadı.";
export const CATEGORY_HAS_PRODUCTS_MESSAGE =
  "Bu kategoriye bağlı ürün bulunmaktadır. Önce ilgili ürünleri silmeli veya başka bir kategoriye taşımalısınız.";
const CATEGORY_SAVE_ERROR_MESSAGE = "Kategori kaydedilemedi. Lütfen bilgileri kontrol edin.";
const CATEGORY_DELETE_ERROR_MESSAGE = "Kategori silinemedi. Lütfen tekrar deneyin.";

export async function getActiveCategories(): Promise<Category[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select(CATEGORY_SELECT)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(CATEGORY_ERROR_MESSAGE);
  }

  return data as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select(CATEGORY_SELECT)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new Error(CATEGORY_ERROR_MESSAGE);
  }

  return data as Category | null;
}

export async function getAdminCategories(): Promise<Category[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select(CATEGORY_SELECT)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(CATEGORY_ERROR_MESSAGE);
  }

  return data as Category[];
}

export async function createCategory(data: CategoryInput): Promise<Category> {
  const supabase = await createClient();

  const { data: category, error } = await supabase
    .from("categories")
    .insert(data)
    .select(CATEGORY_SELECT)
    .single();

  if (error) {
    if (isSlugUniqueConstraintError(error)) {
      throw new Error(CATEGORY_SLUG_CONFLICT_MESSAGE);
    }

    throw new Error(CATEGORY_SAVE_ERROR_MESSAGE);
  }

  return category as Category;
}

export async function updateCategory(id: string, data: CategoryInput): Promise<Category> {
  const supabase = await createClient();

  const { data: category, error } = await supabase
    .from("categories")
    .update(data)
    .eq("id", id)
    .select(CATEGORY_SELECT)
    .single();

  if (error) {
    if (isSlugUniqueConstraintError(error)) {
      throw new Error(CATEGORY_SLUG_CONFLICT_MESSAGE);
    }

    throw new Error(CATEGORY_SAVE_ERROR_MESSAGE);
  }

  return category as Category;
}

export async function deleteCategory(id: string): Promise<void> {
  const supabase = await createClient();

  const { count, error: countError } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_id", id);

  if (countError) {
    throw new Error(CATEGORY_DELETE_ERROR_MESSAGE);
  }

  if ((count ?? 0) > 0) {
    throw new Error(CATEGORY_HAS_PRODUCTS_MESSAGE);
  }

  const { data: deletedCategory, error } = await supabase
    .from("categories")
    .delete()
    .eq("id", id)
    .select(CATEGORY_SELECT)
    .single();

  if (error) {
    throw new Error(CATEGORY_HAS_PRODUCTS_MESSAGE);
  }

  try {
    await deleteServerImageFromPublicUrl(deletedCategory.image_url, CATEGORY_IMAGE_BUCKET);
  } catch (storageError) {
    console.warn("Silinen kategori görseli storage üzerinden temizlenemedi:", storageError);
  }
}
