"use server";

import { revalidatePath } from "next/cache";
import {
  deleteContactMessage,
  markContactMessageAsRead
} from "@/lib/supabase/contactMessages";

export type ContactMessageAdminActionState = {
  success: boolean;
  message: string;
};

const ERROR_MESSAGE = "Mesaj işlemi tamamlanamadı.";

export async function markContactMessageAsReadAction(
  id: string
): Promise<ContactMessageAdminActionState> {
  try {
    await markContactMessageAsRead(id);
    revalidatePath("/admin/messages");

    return { success: true, message: "Mesaj okundu olarak işaretlendi." };
  } catch {
    return { success: false, message: ERROR_MESSAGE };
  }
}

export async function deleteContactMessageAction(id: string): Promise<ContactMessageAdminActionState> {
  try {
    await deleteContactMessage(id);
    revalidatePath("/admin/messages");

    return { success: true, message: "Mesaj silindi." };
  } catch {
    return { success: false, message: ERROR_MESSAGE };
  }
}
