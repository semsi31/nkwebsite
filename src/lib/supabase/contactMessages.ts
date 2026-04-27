import { createClient } from "@/lib/supabase/server";
import type { ContactMessageInput } from "@/lib/validations/contactMessageSchema";
import type { ContactMessage } from "@/types/contactMessage";

const CONTACT_MESSAGE_SELECT = "id,name,phone,email,message,is_read,created_at";
const CONTACT_MESSAGE_ERROR_MESSAGE = "Mesaj bilgileri alınamadı.";
const CONTACT_MESSAGE_SAVE_ERROR_MESSAGE = "Mesaj kaydedilemedi.";
const CONTACT_MESSAGE_UPDATE_ERROR_MESSAGE = "Mesaj güncellenemedi.";
const CONTACT_MESSAGE_DELETE_ERROR_MESSAGE = "Mesaj silinemedi.";

export async function createContactMessage(data: ContactMessageInput): Promise<ContactMessage> {
  const supabase = await createClient();

  const { data: contactMessage, error } = await supabase
    .from("contact_messages")
    .insert(data)
    .select(CONTACT_MESSAGE_SELECT)
    .single();

  if (error) {
    throw new Error(CONTACT_MESSAGE_SAVE_ERROR_MESSAGE);
  }

  return contactMessage as ContactMessage;
}

export async function getAdminContactMessages(): Promise<ContactMessage[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("contact_messages")
    .select(CONTACT_MESSAGE_SELECT)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(CONTACT_MESSAGE_ERROR_MESSAGE);
  }

  return data as ContactMessage[];
}

export async function markContactMessageAsRead(id: string): Promise<ContactMessage> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("contact_messages")
    .update({ is_read: true })
    .eq("id", id)
    .select(CONTACT_MESSAGE_SELECT)
    .single();

  if (error) {
    throw new Error(CONTACT_MESSAGE_UPDATE_ERROR_MESSAGE);
  }

  return data as ContactMessage;
}

export async function deleteContactMessage(id: string): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase.from("contact_messages").delete().eq("id", id);

  if (error) {
    throw new Error(CONTACT_MESSAGE_DELETE_ERROR_MESSAGE);
  }
}
