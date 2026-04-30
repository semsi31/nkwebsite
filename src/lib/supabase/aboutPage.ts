import { FALLBACK_ABOUT_CONTENT } from "@/lib/about/fallbackAboutContent";
import type { AboutPageFormValues } from "@/lib/validations/aboutPageSchema";
import type { AboutPageRow, ResolvedAboutPage } from "@/types/aboutPage";
import { createClient } from "@/lib/supabase/server";

const ABOUT_PAGE_SELECT =
  "id,eyebrow,title,subtitle,main_title,main_description,image_url,image_alt,image_overlay_text,highlight_title,highlight_description,feature_1_title,feature_1_description,feature_2_title,feature_2_description,feature_3_title,feature_3_description,feature_4_title,feature_4_description,is_active,created_at,updated_at";

const ABOUT_PAGE_LOAD_ERROR = "Hakkımızda içeriği yüklenemedi.";
const ABOUT_PAGE_SAVE_ERROR = "Hakkımızda içeriği kaydedilemedi.";

type SupabaseErrorShape = {
  code?: string;
  message?: string;
};

function isMissingColumnError(error: SupabaseErrorShape): boolean {
  const message = error.message?.toLowerCase() ?? "";

  return error.code === "PGRST204" || message.includes("column") || message.includes("does not exist");
}

function pickText(value: string | null | undefined, fallback: string): string {
  const trimmed = value?.trim();

  return trimmed ? trimmed : fallback;
}

function pickOptionalUrl(value: string | null | undefined): string | null {
  const trimmed = value?.trim();

  return trimmed ? trimmed : null;
}

export function mergeAboutPageWithFallback(row: AboutPageRow | null): ResolvedAboutPage {
  if (!row || !row.is_active) {
    return { ...FALLBACK_ABOUT_CONTENT };
  }

  const fb = FALLBACK_ABOUT_CONTENT;

  return {
    eyebrow: pickText(row.eyebrow, fb.eyebrow),
    title: pickText(row.title, fb.title),
    subtitle: pickText(row.subtitle, fb.subtitle),
    mainTitle: pickText(row.main_title, fb.mainTitle),
    mainDescription: pickText(row.main_description, fb.mainDescription),
    imageUrl: pickOptionalUrl(row.image_url),
    imageAlt: pickText(row.image_alt, fb.imageAlt),
    imageOverlayText: pickOptionalUrl(row.image_overlay_text)
  };
}

function nullIfEmpty(value: string): string | null {
  const t = value.trim();

  return t ? t : null;
}

function normalizeRow(data: Record<string, unknown> | null): AboutPageRow | null {
  if (!data || typeof data.id !== "string") {
    return null;
  }

  const r = data as AboutPageRow;

  return {
    id: r.id,
    eyebrow: r.eyebrow ?? null,
    title: r.title,
    subtitle: r.subtitle ?? null,
    main_title: r.main_title ?? null,
    main_description: r.main_description ?? null,
    image_url: r.image_url ?? null,
    image_alt: r.image_alt ?? null,
    image_overlay_text: r.image_overlay_text ?? null,
    highlight_title: r.highlight_title ?? null,
    highlight_description: r.highlight_description ?? null,
    feature_1_title: r.feature_1_title ?? null,
    feature_1_description: r.feature_1_description ?? null,
    feature_2_title: r.feature_2_title ?? null,
    feature_2_description: r.feature_2_description ?? null,
    feature_3_title: r.feature_3_title ?? null,
    feature_3_description: r.feature_3_description ?? null,
    feature_4_title: r.feature_4_title ?? null,
    feature_4_description: r.feature_4_description ?? null,
    is_active: Boolean(r.is_active),
    created_at: String(r.created_at ?? ""),
    updated_at: String(r.updated_at ?? "")
  };
}

export function toAboutPageFormValues(row: AboutPageRow | null): AboutPageFormValues {
  if (!row) {
    return {
      eyebrow: "",
      title: "",
      subtitle: "",
      main_title: "",
      main_description: "",
      image_url: "",
      image_alt: "",
      image_overlay_text: "",
      is_active: true
    };
  }

  return {
    eyebrow: row.eyebrow ?? "",
    title: row.title,
    subtitle: row.subtitle ?? "",
    main_title: row.main_title ?? "",
    main_description: row.main_description ?? "",
    image_url: row.image_url ?? "",
    image_alt: row.image_alt ?? "",
    image_overlay_text: row.image_overlay_text ?? "",
    is_active: row.is_active
  };
}

/** Public: aktif satır + fallback birleşimi */
export async function getAboutPage(): Promise<ResolvedAboutPage> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("about_page").select(ABOUT_PAGE_SELECT).limit(1).maybeSingle();

    if (error) {
      if (isMissingColumnError(error)) {
        console.warn("about_page:", error.message);

        return { ...FALLBACK_ABOUT_CONTENT };
      }

      return { ...FALLBACK_ABOUT_CONTENT };
    }

    return mergeAboutPageWithFallback(normalizeRow(data as Record<string, unknown>));
  } catch {
    return { ...FALLBACK_ABOUT_CONTENT };
  }
}

/** Admin: tek satır (aktif/pasif fark etmez) */
export async function getAdminAboutPage(): Promise<AboutPageRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("about_page").select(ABOUT_PAGE_SELECT).limit(1).maybeSingle();

  if (error) {
    if (isMissingColumnError(error)) {
      throw new Error("about_page tablosu veya kolonları bulunamadı. schema.sql migration'ını çalıştırın.");
    }

    throw new Error(ABOUT_PAGE_LOAD_ERROR);
  }

  return normalizeRow(data as Record<string, unknown> | null);
}

function toDbPayload(input: AboutPageFormValues) {
  return {
    eyebrow: nullIfEmpty(input.eyebrow),
    title: input.title.trim(),
    subtitle: nullIfEmpty(input.subtitle),
    main_title: nullIfEmpty(input.main_title),
    main_description: nullIfEmpty(input.main_description),
    image_url: nullIfEmpty(input.image_url),
    image_alt: nullIfEmpty(input.image_alt),
    image_overlay_text: nullIfEmpty(input.image_overlay_text),
    is_active: input.is_active
  };
}

export async function upsertAboutPage(input: AboutPageFormValues): Promise<AboutPageRow> {
  const supabase = await createClient();
  const payload = toDbPayload(input);
  const existing = await getAdminAboutPage();

  const result = existing
    ? await supabase.from("about_page").update(payload).eq("id", existing.id).select(ABOUT_PAGE_SELECT).single()
    : await supabase.from("about_page").insert(payload).select(ABOUT_PAGE_SELECT).single();

  if (result.error) {
    if (isMissingColumnError(result.error)) {
      throw new Error("about_page tablosu veya kolonları bulunamadı. schema.sql migration'ını çalıştırın.");
    }

    throw new Error(ABOUT_PAGE_SAVE_ERROR);
  }

  const row = normalizeRow(result.data as Record<string, unknown>);

  if (!row) {
    throw new Error(ABOUT_PAGE_SAVE_ERROR);
  }

  return row;
}
