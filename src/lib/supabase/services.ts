import { createClient } from "@/lib/supabase/server";
import {
  createServiceWithOrder,
  deleteServiceAndCloseOrderGap,
  updateServiceWithOrder
} from "@/lib/services/reorderServices";
import type { ServiceInput } from "@/lib/validations/serviceSchema";
import type { Service } from "@/types/service";

const SERVICE_SELECT =
  "id,title,slug,short_description,description,image_url,icon_name,sort_order,is_active,created_at,updated_at";
const SERVICE_ERROR_MESSAGE = "Hizmet bilgileri alınamadı.";

export async function getActiveServices(): Promise<Service[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("services")
    .select(SERVICE_SELECT)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(SERVICE_ERROR_MESSAGE);
  }

  return data as Service[];
}

export async function getAdminServices(): Promise<Service[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("services")
    .select(SERVICE_SELECT)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(SERVICE_ERROR_MESSAGE);
  }

  return data as Service[];
}

export async function createService(data: ServiceInput): Promise<Service> {
  return createServiceWithOrder(data);
}

export async function updateService(id: string, data: ServiceInput): Promise<Service> {
  return updateServiceWithOrder(id, data);
}

export async function deleteService(id: string): Promise<void> {
  await deleteServiceAndCloseOrderGap(id);
}
