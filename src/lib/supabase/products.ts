import { getCategoryBySlug } from "@/lib/supabase/categories";
import { createClient } from "@/lib/supabase/server";
import { deleteServerImageFromPublicUrl } from "@/lib/supabase/serverStorage";
import { isSlugUniqueConstraintError, PRODUCT_SLUG_CONFLICT_MESSAGE } from "@/lib/supabase/slugUniqueness";
import type { ProductInput } from "@/lib/validations/productSchema";
import type { Product } from "@/types/product";

const PRODUCT_IMAGE_BUCKET = "product-images";
const PRODUCT_SELECT =
  "id,category_id,name,slug,short_description,description,image_url,gallery_urls,brand_name,brand_logo_url,sort_order,is_featured,show_in_catalog,is_active,created_at,updated_at";
const PRODUCT_ERROR_MESSAGE = "Ürün bilgileri alınamadı.";
const PRODUCT_SAVE_ERROR_MESSAGE = "Ürün kaydedilemedi. Lütfen bilgileri kontrol edin.";
const PRODUCT_DELETE_ERROR_MESSAGE = "Ürün silinemedi. Lütfen tekrar deneyin.";

export async function getActiveProducts(): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(PRODUCT_ERROR_MESSAGE);
  }

  return data as Product[];
}

export async function getProductsByCategorySlug(categorySlug: string): Promise<Product[]> {
  const category = await getCategoryBySlug(categorySlug);

  if (!category) {
    return [];
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("category_id", category.id)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(PRODUCT_ERROR_MESSAGE);
  }

  return data as Product[];
}

export async function getProductBySlug(productSlug: string): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", productSlug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new Error(PRODUCT_ERROR_MESSAGE);
  }

  return data as Product | null;
}

export async function getRelatedActiveProducts(
  categoryId: string,
  excludeProductId: string,
  limit = 4
): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("category_id", categoryId)
    .eq("is_active", true)
    .neq("id", excludeProductId)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true })
    .limit(limit);

  if (error) {
    throw new Error(PRODUCT_ERROR_MESSAGE);
  }

  return data as Product[];
}

export async function getCatalogProducts(): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_active", true)
    .eq("show_in_catalog", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(PRODUCT_ERROR_MESSAGE);
  }

  return data as Product[];
}

export async function getAdminProducts(): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(PRODUCT_ERROR_MESSAGE);
  }

  return data as Product[];
}

export async function createProduct(data: ProductInput): Promise<Product> {
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .insert(data)
    .select(PRODUCT_SELECT)
    .single();

  if (error) {
    if (isSlugUniqueConstraintError(error)) {
      throw new Error(PRODUCT_SLUG_CONFLICT_MESSAGE);
    }

    throw new Error(PRODUCT_SAVE_ERROR_MESSAGE);
  }

  if (product.slug !== data.slug) {
    throw new Error(PRODUCT_SAVE_ERROR_MESSAGE);
  }

  return product as Product;
}

export async function updateProduct(id: string, data: ProductInput): Promise<Product> {
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .update(data)
    .eq("id", id)
    .select(PRODUCT_SELECT)
    .single();

  if (error) {
    if (isSlugUniqueConstraintError(error)) {
      throw new Error(PRODUCT_SLUG_CONFLICT_MESSAGE);
    }

    throw new Error(PRODUCT_SAVE_ERROR_MESSAGE);
  }

  if (product.slug !== data.slug) {
    throw new Error(PRODUCT_SAVE_ERROR_MESSAGE);
  }

  return product as Product;
}

export async function deleteProduct(id: string): Promise<void> {
  const supabase = await createClient();

  const { data: deletedProduct, error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)
    .select(PRODUCT_SELECT)
    .single();

  if (error) {
    throw new Error(PRODUCT_DELETE_ERROR_MESSAGE);
  }

  try {
    await deleteServerImageFromPublicUrl(deletedProduct.image_url, PRODUCT_IMAGE_BUCKET);
  } catch (storageError) {
    console.warn("Silinen ürün görseli storage üzerinden temizlenemedi:", storageError);
  }
}
