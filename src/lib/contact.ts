import type { SiteSettings } from "@/types/siteSettings";

export const fallbackSiteSettings: SiteSettings = {
  id: null,
  phone: null,
  whatsapp_phone: null,
  email: null,
  address: null,
  google_maps_url: null,
  google_maps_embed_url: null,
  instagram_url: null,
  logo_url: null,
  updated_at: null
};

function normalizeWhatsappPhone(phone: string): string {
  const normalizedPhone = phone.replace(/\D/g, "");

  if (normalizedPhone.startsWith("0")) {
    return `9${normalizedPhone}`;
  }

  return normalizedPhone;
}

export function whatsappUrl(phone: string | null | undefined, message = ""): string | null {
  if (!phone) {
    return null;
  }

  const normalizedPhone = normalizeWhatsappPhone(phone);

  if (!normalizedPhone) {
    return null;
  }

  const encodedMessage = encodeURIComponent(message);

  return encodedMessage ? `https://wa.me/${normalizedPhone}?text=${encodedMessage}` : `https://wa.me/${normalizedPhone}`;
}

export function phoneHref(phone: string | null | undefined): string | null {
  if (!phone) {
    return null;
  }

  return `tel:${phone}`;
}
