import { createClient } from "@/lib/supabase/server";
import type { HeroSlideInput } from "@/lib/validations/heroSlideSchema";
import type { HeroSlide } from "@/types/heroSlide";

const HERO_SLIDE_SELECT =
  "id,label,title,description,primary_cta_label,primary_cta_href,secondary_cta_label,secondary_cta_href,background_image_url,sort_order,is_active,created_at,updated_at";
const HERO_SLIDE_ERROR_MESSAGE = "Slider bilgileri alınamadı.";
const HERO_SLIDE_SAVE_ERROR_MESSAGE = "Slider kaydedilemedi. Lütfen bilgileri kontrol edin.";
const HERO_SLIDE_DELETE_ERROR_MESSAGE = "Slider silinemedi. Lütfen tekrar deneyin.";

export async function getActiveHeroSlides(): Promise<HeroSlide[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("hero_slides")
    .select(HERO_SLIDE_SELECT)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(HERO_SLIDE_ERROR_MESSAGE);
  }

  return data as HeroSlide[];
}

export async function getAdminHeroSlides(): Promise<HeroSlide[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("hero_slides")
    .select(HERO_SLIDE_SELECT)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(HERO_SLIDE_ERROR_MESSAGE);
  }

  return data as HeroSlide[];
}

export async function createHeroSlide(data: HeroSlideInput): Promise<HeroSlide> {
  const supabase = await createClient();

  const { data: slide, error } = await supabase
    .from("hero_slides")
    .insert(data)
    .select(HERO_SLIDE_SELECT)
    .single();

  if (error) {
    throw new Error(HERO_SLIDE_SAVE_ERROR_MESSAGE);
  }

  return slide as HeroSlide;
}

export async function updateHeroSlide(id: string, data: HeroSlideInput): Promise<HeroSlide> {
  const supabase = await createClient();

  const { data: slide, error } = await supabase
    .from("hero_slides")
    .update(data)
    .eq("id", id)
    .select(HERO_SLIDE_SELECT)
    .single();

  if (error) {
    throw new Error(HERO_SLIDE_SAVE_ERROR_MESSAGE);
  }

  return slide as HeroSlide;
}

export async function deleteHeroSlide(id: string): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase.from("hero_slides").delete().eq("id", id);

  if (error) {
    throw new Error(HERO_SLIDE_DELETE_ERROR_MESSAGE);
  }
}
