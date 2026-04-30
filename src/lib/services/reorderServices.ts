import { createClient } from "@/lib/supabase/server";
import { deleteServerImageFromPublicUrl } from "@/lib/supabase/serverStorage";
import { isSlugUniqueConstraintError, SERVICE_SLUG_CONFLICT_MESSAGE } from "@/lib/supabase/slugUniqueness";
import type { ServiceInput } from "@/lib/validations/serviceSchema";
import type { Service } from "@/types/service";

const SERVICE_IMAGE_BUCKET = "service-images";
const SERVICE_SELECT =
  "id,title,slug,short_description,description,image_url,icon_name,sort_order,is_active,created_at,updated_at";
const SERVICE_ORDER_SELECT = "id,sort_order,created_at";
const TEMP_ORDER_OFFSET = 1000000;

type OrderedService = {
  id: string;
  sort_order: number;
  created_at: string;
};

type OrderedServiceWithFinalOrder = OrderedService & {
  finalOrder: number;
};

function sortServicesForOrdering(services: OrderedService[]): OrderedService[] {
  return [...services].sort((first, second) => {
    if (first.sort_order !== second.sort_order) {
      return first.sort_order - second.sort_order;
    }

    return first.created_at.localeCompare(second.created_at);
  });
}

function clampOrder(order: number, min: number, max: number): number {
  return Math.min(Math.max(order, min), max);
}

function compactServices(services: OrderedService[]): OrderedServiceWithFinalOrder[] {
  return sortServicesForOrdering(services).map((service, index) => ({
    ...service,
    finalOrder: index + 1
  }));
}

function buildCreateOrderPlan(services: OrderedService[], requestedOrder: number | null): OrderedServiceWithFinalOrder[] {
  const compactedServices = compactServices(services);
  const targetOrder = requestedOrder ? clampOrder(requestedOrder, 1, compactedServices.length + 1) : compactedServices.length + 1;

  return compactedServices.map((service) => ({
    ...service,
    finalOrder: service.finalOrder >= targetOrder ? service.finalOrder + 1 : service.finalOrder
  }));
}

function buildUpdateOrderPlan(
  services: OrderedService[],
  serviceId: string,
  requestedOrder: number | null
): { currentService: OrderedService; orderedServices: OrderedServiceWithFinalOrder[] } {
  const currentService = services.find((service) => service.id === serviceId);

  if (!currentService) {
    throw new Error("Hizmet bulunamadı.");
  }

  const otherServices = compactServices(services.filter((service) => service.id !== serviceId));
  const targetOrder = requestedOrder ? clampOrder(requestedOrder, 1, services.length) : services.length;
  const orderedServices: OrderedServiceWithFinalOrder[] = [];

  for (const service of otherServices) {
    if (orderedServices.length + 1 === targetOrder) {
      orderedServices.push({ ...currentService, finalOrder: targetOrder });
    }

    orderedServices.push({
      ...service,
      finalOrder: orderedServices.length + 1
    });
  }

  if (!orderedServices.some((service) => service.id === serviceId)) {
    orderedServices.push({ ...currentService, finalOrder: orderedServices.length + 1 });
  }

  return { currentService, orderedServices };
}

async function getOrderedServices(): Promise<OrderedService[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select(SERVICE_ORDER_SELECT)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error("Hizmet sıralaması alınamadı.");
  }

  return data as OrderedService[];
}

async function moveServicesToTemporaryOrders(services: OrderedService[]): Promise<void> {
  const supabase = await createClient();

  for (const service of services) {
    const { error } = await supabase
      .from("services")
      .update({ sort_order: service.sort_order + TEMP_ORDER_OFFSET })
      .eq("id", service.id);

    if (error) {
      throw new Error("Hizmet sıralaması güncellenemedi.");
    }
  }
}

async function applyFinalOrders(services: OrderedServiceWithFinalOrder[]): Promise<void> {
  const supabase = await createClient();

  for (const service of services) {
    const { error } = await supabase
      .from("services")
      .update({ sort_order: service.finalOrder })
      .eq("id", service.id);

    if (error) {
      throw new Error("Hizmet sıralaması güncellenemedi.");
    }
  }
}

export async function createServiceWithOrder(input: ServiceInput): Promise<Service> {
  const supabase = await createClient();
  const orderedServices = await getOrderedServices();
  const serviceOrderPlan = buildCreateOrderPlan(orderedServices, input.sort_order);
  const targetOrder = input.sort_order ? clampOrder(input.sort_order, 1, orderedServices.length + 1) : orderedServices.length + 1;

  await moveServicesToTemporaryOrders(orderedServices);

  const { data: service, error } = await supabase
    .from("services")
    .insert({ ...input, sort_order: targetOrder })
    .select(SERVICE_SELECT)
    .single();

  if (error) {
    if (isSlugUniqueConstraintError(error)) {
      throw new Error(SERVICE_SLUG_CONFLICT_MESSAGE);
    }

    throw new Error("Hizmet kaydedilemedi. Lütfen bilgileri kontrol edin.");
  }

  await applyFinalOrders(serviceOrderPlan);

  return service as Service;
}

export async function updateServiceWithOrder(id: string, input: ServiceInput): Promise<Service> {
  const supabase = await createClient();
  const orderedServices = await getOrderedServices();
  const { orderedServices: serviceOrderPlan } = buildUpdateOrderPlan(orderedServices, id, input.sort_order);
  const targetOrder = serviceOrderPlan.find((service) => service.id === id)?.finalOrder;

  if (!targetOrder) {
    throw new Error("Hizmet sıralaması güncellenemedi.");
  }

  await moveServicesToTemporaryOrders(orderedServices);

  const { data: service, error } = await supabase
    .from("services")
    .update({ ...input, sort_order: targetOrder })
    .eq("id", id)
    .select(SERVICE_SELECT)
    .single();

  if (error) {
    if (isSlugUniqueConstraintError(error)) {
      throw new Error(SERVICE_SLUG_CONFLICT_MESSAGE);
    }

    throw new Error("Hizmet kaydedilemedi. Lütfen bilgileri kontrol edin.");
  }

  await applyFinalOrders(serviceOrderPlan.filter((orderedService) => orderedService.id !== id));

  return service as Service;
}

export async function deleteServiceAndCloseOrderGap(id: string): Promise<void> {
  const supabase = await createClient();
  const { data: deletedService, error } = await supabase
    .from("services")
    .delete()
    .eq("id", id)
    .select(SERVICE_SELECT)
    .single();

  if (error) {
    throw new Error("Hizmet silinemedi. Lütfen tekrar deneyin.");
  }

  try {
    await deleteServerImageFromPublicUrl(deletedService.image_url, SERVICE_IMAGE_BUCKET);
  } catch (storageError) {
    console.warn("Silinen hizmet görseli storage üzerinden temizlenemedi:", storageError);
  }

  const remainingServices = await getOrderedServices();
  await moveServicesToTemporaryOrders(remainingServices);
  await applyFinalOrders(compactServices(remainingServices));
}
