import { z } from "zod";
import { slugify } from "@/lib/utils/slugify";

const sortOrderSchema = z
  .union([
    z.literal(""),
    z.coerce
      .number()
      .int("Sıralama tam sayı olmalıdır.")
      .min(1, "Sıralama en az 1 olmalıdır.")
  ])
  .optional();

export const serviceSchema = z.object({
  title: z.string().trim().min(1, "Hizmet başlığı zorunludur."),
  slug: z.string().trim().optional(),
  short_description: z.string().trim().optional(),
  description: z.string().trim().optional(),
  image_url: z.string().trim().url("Geçerli bir görsel URL girin.").optional().or(z.literal("")),
  icon_name: z.string().trim().optional(),
  sort_order: sortOrderSchema,
  is_active: z.coerce.boolean().default(true)
});

export const normalizedServiceSchema = serviceSchema.transform((data) => ({
  title: data.title,
  slug: slugify(data.title),
  short_description: data.short_description || null,
  description: data.description || null,
  image_url: data.image_url || null,
  icon_name: data.icon_name || null,
  sort_order: typeof data.sort_order === "number" ? data.sort_order : null,
  is_active: data.is_active
}));

export type ServiceFormValues = z.input<typeof serviceSchema>;
export type ServiceInput = z.output<typeof normalizedServiceSchema>;
