import { HeroSlideTable } from "@/components/admin/HeroSlideTable";
import {
  createHeroSlideAction,
  deleteHeroSlideAction,
  updateHeroSlideAction
} from "@/app/admin/(protected)/hero-slides/actions";
import { getNextHeroSlideSortOrder } from "@/lib/heroSlides/orderHeroSlides";
import { getAdminHeroSlides } from "@/lib/supabase/heroSlides";
import type { HeroSlide } from "@/types/heroSlide";

async function loadHeroSlides(): Promise<HeroSlide[]> {
  try {
    return await getAdminHeroSlides();
  } catch {
    return [];
  }
}

export default async function AdminHeroSlidesPage() {
  const [heroSlides, nextSortOrder] = await Promise.all([
    loadHeroSlides(),
    getNextHeroSlideSortOrder().catch(() => 1)
  ]);

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">Slider</h2>
        <p className="mt-2 text-sm text-slate-600">
          Ana sayfa hero slider görsellerini, metinlerini ve CTA bağlantılarını buradan yönetin.
        </p>
      </div>

      <HeroSlideTable
        heroSlides={heroSlides}
        nextSortOrder={nextSortOrder}
        onCreate={createHeroSlideAction}
        onDelete={deleteHeroSlideAction}
        onUpdate={updateHeroSlideAction}
      />
    </section>
  );
}
