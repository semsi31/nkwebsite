import { createClient } from "@/lib/supabase/server";
import type { HeroSlideInput } from "@/lib/validations/heroSlideSchema";
import type { HeroSlide } from "@/types/heroSlide";

const HERO_SLIDE_SELECT =
  "id,label,title,description,primary_cta_label,primary_cta_href,secondary_cta_label,secondary_cta_href,background_image_url,sort_order,is_active,created_at,updated_at";
const HERO_SLIDE_ORDER_SELECT = "id,sort_order,created_at";
const SORT_ORDER_CONFLICT_MESSAGE = "Bu sıra numarası başka bir slider’da kullanılıyor.";
const SORT_ORDER_MIN_MESSAGE = "Sıralama 1 veya daha büyük olmalıdır.";
const TEMP_ORDER_OFFSET = 1000000;

type OrderedHeroSlide = {
  id: string;
  sort_order: number;
  created_at: string;
};

type OrderedHeroSlideWithFinalOrder = OrderedHeroSlide & {
  finalOrder: number;
};

function assertPositiveSortOrder(sortOrder: number): void {
  if (sortOrder < 1) {
    throw new Error(SORT_ORDER_MIN_MESSAGE);
  }
}

function sortHeroSlidesForOrdering(slides: OrderedHeroSlide[]): OrderedHeroSlide[] {
  return [...slides].sort((first, second) => {
    if (first.sort_order !== second.sort_order) {
      return first.sort_order - second.sort_order;
    }

    return first.created_at.localeCompare(second.created_at);
  });
}

function compactHeroSlides(slides: OrderedHeroSlide[]): OrderedHeroSlideWithFinalOrder[] {
  return sortHeroSlidesForOrdering(slides).map((slide, index) => ({
    ...slide,
    finalOrder: index + 1
  }));
}

async function getOrderedHeroSlides(): Promise<OrderedHeroSlide[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("hero_slides")
    .select(HERO_SLIDE_ORDER_SELECT)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error("Slider sıralaması alınamadı.");
  }

  return data as OrderedHeroSlide[];
}

async function ensureUniqueHeroSlideSortOrder(sortOrder: number, currentSlideId?: string): Promise<void> {
  assertPositiveSortOrder(sortOrder);

  const orderedSlides = await getOrderedHeroSlides();
  const conflictingSlide = orderedSlides.find(
    (slide) => slide.sort_order === sortOrder && slide.id !== currentSlideId
  );

  if (conflictingSlide) {
    throw new Error(SORT_ORDER_CONFLICT_MESSAGE);
  }
}

async function moveHeroSlidesToTemporaryOrders(slides: OrderedHeroSlide[]): Promise<void> {
  const supabase = await createClient();

  for (const slide of slides) {
    const { error } = await supabase
      .from("hero_slides")
      .update({ sort_order: slide.sort_order + TEMP_ORDER_OFFSET })
      .eq("id", slide.id);

    if (error) {
      throw new Error("Slider sıralaması güncellenemedi.");
    }
  }
}

async function applyFinalOrders(slides: OrderedHeroSlideWithFinalOrder[]): Promise<void> {
  const supabase = await createClient();

  for (const slide of slides) {
    const { error } = await supabase
      .from("hero_slides")
      .update({ sort_order: slide.finalOrder })
      .eq("id", slide.id);

    if (error) {
      throw new Error("Slider sıralaması güncellenemedi.");
    }
  }
}

export async function getNextHeroSlideSortOrder(): Promise<number> {
  const orderedSlides = await getOrderedHeroSlides();

  return orderedSlides.length + 1;
}

export async function createHeroSlideWithOrder(input: HeroSlideInput): Promise<HeroSlide> {
  const supabase = await createClient();
  await ensureUniqueHeroSlideSortOrder(input.sort_order);

  const { data: slide, error } = await supabase
    .from("hero_slides")
    .insert(input)
    .select(HERO_SLIDE_SELECT)
    .single();

  if (error) {
    throw new Error("Slider kaydedilemedi. Lütfen bilgileri kontrol edin.");
  }

  return slide as HeroSlide;
}

export async function updateHeroSlideWithOrder(id: string, input: HeroSlideInput): Promise<HeroSlide> {
  const supabase = await createClient();
  await ensureUniqueHeroSlideSortOrder(input.sort_order, id);

  const { data: slide, error } = await supabase
    .from("hero_slides")
    .update(input)
    .eq("id", id)
    .select(HERO_SLIDE_SELECT)
    .single();

  if (error) {
    throw new Error("Slider kaydedilemedi. Lütfen bilgileri kontrol edin.");
  }

  return slide as HeroSlide;
}

export async function normalizeHeroSlideSortOrders(): Promise<void> {
  const orderedSlides = await getOrderedHeroSlides();

  await moveHeroSlidesToTemporaryOrders(orderedSlides);
  await applyFinalOrders(compactHeroSlides(orderedSlides));
}
