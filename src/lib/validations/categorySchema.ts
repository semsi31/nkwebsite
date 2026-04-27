import { z } from "zod";
import { slugify } from "@/lib/utils/slugify";

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Kategori adı zorunludur."),
  slug: z.string().trim().optional(),
  description: z.string().trim().optional(),
  image_url: z.string().trim().url("Geçerli bir görsel URL girin.").optional().or(z.literal("")),
  sort_order: z.coerce.number().int("Sıralama tam sayı olmalıdır.").default(0),
  is_active: z.coerce.boolean().default(true)
});

export const normalizedCategorySchema = categorySchema.transform((data) => ({
  name: data.name,
  slug: data.slug ? slugify(data.slug) : slugify(data.name),
  description: data.description || null,
  image_url: data.image_url || null,
  sort_order: data.sort_order,
  is_active: data.is_active
}));

export type CategoryFormValues = z.input<typeof categorySchema>;
export type CategoryInput = z.output<typeof normalizedCategorySchema>;
