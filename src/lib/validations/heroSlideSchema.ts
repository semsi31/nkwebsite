import { z } from "zod";

function isSafeHref(value: string): boolean {
  if (!value) {
    return true;
  }

  if (value.startsWith("/")) {
    return !value.startsWith("//");
  }

  try {
    const url = new URL(value);

    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export const heroSlideSchema = z.object({
  label: z.string().trim().optional(),
  title: z.string().trim().min(1, "Başlık zorunludur."),
  description: z.string().trim().optional(),
  primary_cta_label: z.string().trim().optional(),
  primary_cta_href: z.string().trim().refine(isSafeHref, "Geçerli bir CTA bağlantısı girin.").optional(),
  secondary_cta_label: z.string().trim().optional(),
  secondary_cta_href: z.string().trim().refine(isSafeHref, "Geçerli bir CTA bağlantısı girin.").optional(),
  background_image_url: z
    .string()
    .trim()
    .url("Geçerli bir görsel URL girin.")
    .optional()
    .or(z.literal("")),
  sort_order: z.coerce
    .number()
    .int("Sıralama tam sayı olmalıdır.")
    .min(1, "Sıralama 1 veya daha büyük olmalıdır.")
    .default(1),
  is_active: z.coerce.boolean().default(true)
});

export const normalizedHeroSlideSchema = heroSlideSchema.transform((data) => ({
  label: data.label || null,
  title: data.title,
  description: data.description || null,
  primary_cta_label: data.primary_cta_label || null,
  primary_cta_href: data.primary_cta_href || null,
  secondary_cta_label: data.secondary_cta_label || null,
  secondary_cta_href: data.secondary_cta_href || null,
  background_image_url: data.background_image_url || null,
  sort_order: data.sort_order,
  is_active: data.is_active
}));

export type HeroSlideFormValues = z.input<typeof heroSlideSchema>;
export type HeroSlideInput = z.output<typeof normalizedHeroSlideSchema>;
