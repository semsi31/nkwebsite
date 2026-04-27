import { z } from "zod";

export const contactMessageSchema = z.object({
  name: z.string().trim().min(1, "Ad soyad zorunludur."),
  phone: z.string().trim().optional(),
  email: z.string().trim().email("Geçerli bir e-posta adresi girin.").optional().or(z.literal("")),
  message: z.string().trim().min(1, "Mesaj zorunludur.").max(2000, "Mesaj en fazla 2000 karakter olabilir.")
});

export const normalizedContactMessageSchema = contactMessageSchema.transform((data) => ({
  name: data.name,
  phone: data.phone || null,
  email: data.email || null,
  message: data.message
}));

export type ContactMessageFormValues = z.input<typeof contactMessageSchema>;
export type ContactMessageInput = z.output<typeof normalizedContactMessageSchema>;
