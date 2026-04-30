import { z } from "zod";

const optionalUrl = z.string().trim().url("Geçerli bir URL girin.").optional().or(z.literal(""));

export const siteSettingsSchema = z.object({
  phone: z.string().trim().optional(),
  whatsapp_phone: z.string().trim().optional(),
  email: z.string().trim().email("Geçerli bir e-posta adresi girin.").optional().or(z.literal("")),
  address: z.string().trim().optional(),
  google_maps_url: optionalUrl,
  google_maps_embed_url: optionalUrl,
  instagram_url: optionalUrl,
  logo_url: optionalUrl
});

export const normalizedSiteSettingsSchema = siteSettingsSchema.transform((data) => ({
  phone: data.phone || null,
  whatsapp_phone: data.whatsapp_phone || null,
  email: data.email || null,
  address: data.address || null,
  google_maps_url: data.google_maps_url || null,
  google_maps_embed_url: data.google_maps_embed_url || null,
  instagram_url: data.instagram_url || null,
  logo_url: data.logo_url || null
}));

export type SiteSettingsFormValues = z.input<typeof siteSettingsSchema>;
export type SiteSettingsInput = z.output<typeof normalizedSiteSettingsSchema>;
