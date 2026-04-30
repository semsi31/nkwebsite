"use server";

import { revalidatePath } from "next/cache";
import {
  createService,
  deleteService,
  updateService
} from "@/lib/supabase/services";
import { ensureUniqueServiceSlug } from "@/lib/supabase/slugUniqueness";
import {
  normalizedServiceSchema,
  type ServiceFormValues
} from "@/lib/validations/serviceSchema";

export type ServiceActionState = {
  success: boolean;
  message: string;
};

const VALIDATION_ERROR_MESSAGE = "Lütfen hizmet bilgilerini kontrol edin.";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return VALIDATION_ERROR_MESSAGE;
}

function revalidateServicePaths() {
  revalidatePath("/admin/services");
  revalidatePath("/hizmetlerimiz");
}

export async function createServiceAction(values: ServiceFormValues): Promise<ServiceActionState> {
  const parsed = normalizedServiceSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await ensureUniqueServiceSlug(parsed.data.slug);
    await createService(parsed.data);
    revalidateServicePaths();

    return { success: true, message: "Hizmet başarıyla oluşturuldu." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function updateServiceAction(
  id: string,
  values: ServiceFormValues
): Promise<ServiceActionState> {
  const parsed = normalizedServiceSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: VALIDATION_ERROR_MESSAGE };
  }

  try {
    await ensureUniqueServiceSlug(parsed.data.slug, id);
    await updateService(id, parsed.data);
    revalidateServicePaths();

    return { success: true, message: "Hizmet başarıyla güncellendi." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function deleteServiceAction(id: string): Promise<ServiceActionState> {
  try {
    await deleteService(id);
    revalidateServicePaths();

    return { success: true, message: "Hizmet başarıyla silindi." };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}
