import type { SiteSettings } from "@/types/siteSettings";

export const fallbackSiteSettings: SiteSettings = {
  id: null,
  phone: "0534 304 11 31",
  whatsapp_phone: "905343041131",
  email: "nk.hijyen@hotmail.com",
  address: null,
  google_maps_url: null,
  instagram_url: null,
  updated_at: null
};

function normalizeWhatsappPhone(phone: string | null | undefined): string {
  const normalizedPhone = phone?.replace(/\D/g, "") || fallbackSiteSettings.whatsapp_phone || "";

  if (normalizedPhone.startsWith("0")) {
    return `9${normalizedPhone}`;
  }

  return normalizedPhone;
}

export function whatsappUrl(phone: string | null | undefined, message = ""): string {
  const normalizedPhone = normalizeWhatsappPhone(phone);
  const encodedMessage = encodeURIComponent(message);

  return encodedMessage ? `https://wa.me/${normalizedPhone}?text=${encodedMessage}` : `https://wa.me/${normalizedPhone}`;
}

export function phoneHref(phone: string | null | undefined): string {
  const normalizedPhone = phone?.replace(/\D/g, "") || fallbackSiteSettings.phone?.replace(/\D/g, "") || "";

  return `tel:${normalizedPhone}`;
}
