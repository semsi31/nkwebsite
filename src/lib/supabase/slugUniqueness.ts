import { createClient } from "@/lib/supabase/server";

type SlugTable = "categories" | "products" | "services";

type SlugConflictRecord = {
  id: string;
  is_active?: boolean;
  name?: string;
  slug: string;
  title?: string;
  updated_at?: string;
};

type SupabaseErrorLike = {
  code?: string;
  details?: string;
  message?: string;
};

export const CATEGORY_SLUG_CONFLICT_MESSAGE =
  "Bu kategori adıyla oluşan slug başka bir kategoride kullanılıyor. Lütfen kategori adını farklılaştırın.";
export const PRODUCT_SLUG_CONFLICT_MESSAGE =
  "Bu ürün adıyla oluşan slug başka bir üründe kullanılıyor. Lütfen ürün adını farklılaştırın.";
export const SERVICE_SLUG_CONFLICT_MESSAGE =
  "Bu hizmet başlığıyla oluşan slug başka bir hizmette kullanılıyor. Lütfen hizmet başlığını farklılaştırın.";

export class SlugConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SlugConflictError";
  }
}

export function isSlugUniqueConstraintError(error: SupabaseErrorLike): boolean {
  const text = `${error.message ?? ""} ${error.details ?? ""}`.toLowerCase();

  return error.code === "23505" && text.includes("slug");
}

async function getSlugConflictRecord(
  table: SlugTable,
  slug: string,
  currentRecordId?: string
): Promise<SlugConflictRecord | null> {
  const supabase = await createClient();
  const selectColumns =
    table === "services" ? "id,title,slug,is_active,updated_at" : "id,name,slug,is_active,updated_at";
  const { data, error } = await supabase.from(table).select(selectColumns).eq("slug", slug).limit(5);

  if (error) {
    throw new Error("Slug benzersizliği kontrol edilemedi.");
  }

  const records = data as SlugConflictRecord[];

  return records.find((record) => record.id !== currentRecordId) ?? null;
}

async function assertUniqueSlug(
  table: SlugTable,
  slug: string,
  conflictMessage: string,
  currentRecordId?: string
): Promise<string> {
  const existingRecord = await getSlugConflictRecord(table, slug, currentRecordId);

  if (existingRecord) {
    if (table === "products") {
      console.warn("Slug conflict product:", existingRecord);
    } else {
      console.warn("Slug conflict record:", existingRecord);
    }

    throw new SlugConflictError(conflictMessage);
  }

  return slug;
}

export function ensureUniqueCategorySlug(slug: string, currentCategoryId?: string): Promise<string> {
  return assertUniqueSlug("categories", slug, CATEGORY_SLUG_CONFLICT_MESSAGE, currentCategoryId);
}

export function ensureUniqueProductSlug(slug: string, currentProductId?: string): Promise<string> {
  return assertUniqueSlug("products", slug, PRODUCT_SLUG_CONFLICT_MESSAGE, currentProductId);
}

export function ensureUniqueServiceSlug(slug: string, currentServiceId?: string): Promise<string> {
  return assertUniqueSlug("services", slug, SERVICE_SLUG_CONFLICT_MESSAGE, currentServiceId);
}
