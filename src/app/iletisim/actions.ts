"use server";

import { revalidatePath } from "next/cache";
import { createContactMessage } from "@/lib/supabase/contactMessages";
import {
  normalizedContactMessageSchema,
  type ContactMessageFormValues
} from "@/lib/validations/contactMessageSchema";

export type ContactMessageActionState = {
  success: boolean;
  message: string;
};

const VALIDATION_ERROR_MESSAGE = "Lütfen iletişim formundaki bilgileri kontrol edin.";
const SAVE_ERROR_MESSAGE = "Mesajınız şu anda alınamadı. Lütfen daha sonra tekrar deneyin.";

export async function createContactMessageAction(
  values: ContactMessageFormValues
): Promise<ContactMessageActionState> {
  const parsed = normalizedContactMessageSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await createContactMessage(parsed.data);
    revalidatePath("/admin/messages");

    return { success: true, message: "Mesajınız başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz." };
  } catch {
    return { success: false, message: SAVE_ERROR_MESSAGE };
  }
}
