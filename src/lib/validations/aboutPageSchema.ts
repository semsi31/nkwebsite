import { z } from "zod";

export const aboutPageSchema = z.object({
  eyebrow: z.string(),
  title: z.string().min(1, "Ana başlık gereklidir."),
  subtitle: z.string(),
  main_title: z.string(),
  main_description: z.string(),
  image_url: z.string(),
  image_alt: z.string(),
  image_overlay_text: z.string(),
  is_active: z.boolean()
});

export type AboutPageFormValues = z.infer<typeof aboutPageSchema>;
