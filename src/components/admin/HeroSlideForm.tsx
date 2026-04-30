"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type ChangeEvent, useEffect, useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { HeroSlideActionState } from "@/app/admin/(protected)/hero-slides/actions";
import { SafeImage } from "@/components/ui/SafeImage";
import { replaceHeroImage, type ImageReplacement } from "@/lib/supabase/storage";
import { heroSlideSchema, type HeroSlideFormValues } from "@/lib/validations/heroSlideSchema";
import type { HeroSlide } from "@/types/heroSlide";

type HeroSlideFormProps = {
  heroSlide?: HeroSlide;
  nextSortOrder?: number;
  onSubmit: (values: HeroSlideFormValues) => Promise<HeroSlideActionState>;
  onSuccess?: (message: string) => void;
  onCancel?: () => void;
};

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const textareaClass =
  "mt-1.5 min-h-20 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-600";

export function HeroSlideForm({ heroSlide, nextSortOrder = 1, onSubmit, onSuccess, onCancel }: HeroSlideFormProps) {
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    heroSlide?.background_image_url ?? null
  );
  const [pendingReplacement, setPendingReplacement] = useState<ImageReplacement | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!imagePreview?.startsWith("blob:")) {
      return;
    }

    const blobUrl = imagePreview;

    return () => {
      URL.revokeObjectURL(blobUrl);
    };
  }, [imagePreview]);
  const {
    clearErrors,
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setValue
  } = useForm<HeroSlideFormValues>({
    resolver: zodResolver(heroSlideSchema),
    defaultValues: {
      title: heroSlide?.title ?? "",
      description: heroSlide?.description ?? "",
      background_image_url: heroSlide?.background_image_url ?? "",
      sort_order: heroSlide?.sort_order ?? nextSortOrder,
      is_active: heroSlide?.is_active ?? true
    }
  });

  const backgroundUrlValue = useWatch({ control, name: "background_image_url" });
  const showBackgroundImageError =
    Boolean(errors.background_image_url) && !String(backgroundUrlValue ?? "").trim();

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setFormMessage(null);
    clearErrors("background_image_url");
    setImagePreview(URL.createObjectURL(file));
    setIsUploadingImage(true);

    try {
      if (pendingReplacement) {
        await pendingReplacement.rollbackNewImage();
      }

      const replacement = await replaceHeroImage(file, heroSlide?.background_image_url);
      setPendingReplacement(replacement);
      setValue("background_image_url", replacement.publicUrl, { shouldDirty: true, shouldValidate: true });
      setImagePreview(replacement.publicUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Slider görseli yüklenemedi.";
      setValue("background_image_url", "", { shouldDirty: true, shouldValidate: true });
      setImagePreview(heroSlide?.background_image_url ?? null);
      setFormMessage(message);
    } finally {
      setIsUploadingImage(false);
    }
  }

  function submit(values: HeroSlideFormValues) {
    setFormMessage(null);

    startTransition(async () => {
      const currentReplacement = pendingReplacement;
      const result = await onSubmit(values);

      if (!result.success) {
        clearErrors("background_image_url");
        setFormMessage(result.message);
        return;
      }

      await currentReplacement?.deleteOldImage();
      setPendingReplacement(null);

      if (!heroSlide) {
        reset({
          title: "",
          description: "",
          background_image_url: "",
          sort_order: nextSortOrder + 1,
          is_active: true
        });
        setImagePreview(null);
      }

      onSuccess?.(result.message);
    });
  }

  async function handleCancel() {
    await pendingReplacement?.rollbackNewImage();
    setPendingReplacement(null);
    setValue("background_image_url", heroSlide?.background_image_url ?? "", {
      shouldDirty: true,
      shouldValidate: true
    });
    setImagePreview(heroSlide?.background_image_url ?? null);
    onCancel?.();
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)}>
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <div>
          <h3 className="text-sm font-bold text-slate-950">Temel Bilgiler</h3>
          <p className="mt-1 text-xs text-slate-500">Ana sayfada görünecek temel slider içeriği.</p>
        </div>

        <div>
          <label className={labelClass} htmlFor={heroSlide ? `title-${heroSlide.id}` : "title"}>
            Başlık
          </label>
          <input className={inputClass} id={heroSlide ? `title-${heroSlide.id}` : "title"} {...register("title")} />
          {errors.title ? <p className="mt-1 text-xs text-red-700">{errors.title.message}</p> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor={heroSlide ? `description-${heroSlide.id}` : "description"}>
            Kısa açıklama
          </label>
          <textarea
            className={textareaClass}
            id={heroSlide ? `description-${heroSlide.id}` : "description"}
            {...register("description")}
          />
          {errors.description ? (
            <p className="mt-1 text-xs text-red-700">{errors.description.message}</p>
          ) : null}
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <div>
          <h3 className="text-sm font-bold text-slate-950">Görsel</h3>
          <p className="mt-1 text-xs text-slate-500">16:9 oranında yatay bir hero görseli kullanın.</p>
        </div>

        <input type="hidden" {...register("background_image_url")} />
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-cyan-50/40 p-3">
          <div className="mb-3 flex aspect-video max-h-[220px] items-center justify-center overflow-hidden rounded-xl bg-white">
            <SafeImage
              alt={heroSlide?.title ?? "Slider görseli"}
              className="h-full w-full object-cover"
              fallbackClassName="flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-50 text-sm font-bold text-cyan-700"
              src={imagePreview}
            />
          </div>
          <input
            accept="image/jpeg,image/png,image/webp"
            className="block w-full text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-700 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-cyan-800"
            id={heroSlide ? `image-${heroSlide.id}` : "image"}
            onChange={handleImageChange}
            type="file"
          />
          {isUploadingImage ? <p className="mt-2 text-xs text-cyan-700">Görsel yükleniyor...</p> : null}
          {showBackgroundImageError ? (
            <p className="mt-1 text-xs text-red-700">{errors.background_image_url?.message}</p>
          ) : null}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Görünürlük</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
            <input className="h-4 w-4 rounded border-slate-300 text-cyan-700" type="checkbox" {...register("is_active")} />
            Aktif slider
          </label>
          <div>
            <label className={labelClass} htmlFor={heroSlide ? `sort-${heroSlide.id}` : "sort"}>
              Sıralama
            </label>
            <input
              className={inputClass}
              id={heroSlide ? `sort-${heroSlide.id}` : "sort"}
              min={1}
              type="number"
              {...register("sort_order")}
            />
            {errors.sort_order ? <p className="mt-1 text-xs text-red-700">{errors.sort_order.message}</p> : null}
          </div>
        </div>
      </section>

      {formMessage ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{formMessage}</p> : null}

      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending || isUploadingImage}
          type="submit"
        >
          {isUploadingImage ? "Görsel yükleniyor..." : isPending ? "Kaydediliyor..." : heroSlide ? "Güncelle" : "Slider Ekle"}
        </button>
        {onCancel ? (
          <button
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={handleCancel}
            type="button"
          >
            Vazgeç
          </button>
        ) : null}
      </div>
    </form>
  );
}
