import { z } from "zod";
import { slugify } from "@/lib/utils/slugify";

const CATEGORY_REQUIRED_MESSAGE = "Ürün ekleyebilmek için bir kategori seçmelisiniz.";

function parseGalleryUrls(value: string | undefined): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(/[\n,]/)
    .map((url) => url.trim())
    .filter(Boolean);
}

export const productSchema = z.object({
  category_id: z.string().trim().min(1, CATEGORY_REQUIRED_MESSAGE),
  name: z.string().trim().min(1, "Ürün adı zorunludur."),
  slug: z.string().trim().optional(),
  description: z.string().trim().min(1, "Açıklama zorunludur.").max(2000, "Açıklama en fazla 2000 karakter olabilir."),
  image_url: z.string().trim().min(1, "Ürün görseli yüklemelisiniz.").url("Ürün görseli yüklemelisiniz."),
  gallery_urls: z.string().trim().optional(),
  brand_name: z.string().trim().optional(),
  brand_logo_url: z.string().trim().url("Geçerli bir marka logo URL girin.").optional().or(z.literal("")),
  sort_order: z.coerce.number().int("Sıralama tam sayı olmalıdır.").default(0),
  is_featured: z.coerce.boolean().default(false),
  show_in_catalog: z.coerce.boolean().default(true),
  is_active: z.coerce.boolean().default(true)
});

function createShortDescription(description: string): string | null {
  const trimmedDescription = description.trim();

  if (!trimmedDescription) {
    return null;
  }

  return trimmedDescription.length > 160 ? trimmedDescription.slice(0, 160) : trimmedDescription;
}

export const normalizedProductSchema = productSchema.transform((data) => ({
  category_id: data.category_id,
  name: data.name,
  slug: data.slug ? slugify(data.slug) : slugify(data.name),
  short_description: createShortDescription(data.description),
  description: data.description,
  image_url: data.image_url,
  gallery_urls: parseGalleryUrls(data.gallery_urls),
  brand_name: data.brand_name || null,
  brand_logo_url: data.brand_logo_url || null,
  sort_order: data.sort_order,
  is_featured: data.is_featured,
  show_in_catalog: data.show_in_catalog,
  is_active: data.is_active
}));

export type ProductFormValues = z.input<typeof productSchema>;
export type ProductInput = z.output<typeof normalizedProductSchema>;
