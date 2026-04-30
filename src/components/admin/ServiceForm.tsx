"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type ChangeEvent, useEffect, useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { ServiceActionState } from "@/app/admin/(protected)/services/actions";
import { SafeImage } from "@/components/ui/SafeImage";
import { replaceServiceImage, type ImageReplacement } from "@/lib/supabase/storage";
import { slugify } from "@/lib/utils/slugify";
import { serviceSchema, type ServiceFormValues } from "@/lib/validations/serviceSchema";
import type { Service } from "@/types/service";

type ServiceFormProps = {
  service?: Service;
  onSubmit: (values: ServiceFormValues) => Promise<ServiceActionState>;
  onSuccess?: (message: string) => void;
  onCancel?: () => void;
};

type FormMessage = {
  text: string;
  slug?: string;
};

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const textareaClass =
  "mt-1.5 min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-600";

export function ServiceForm({ service, onSubmit, onSuccess, onCancel }: ServiceFormProps) {
  const [formMessage, setFormMessage] = useState<FormMessage | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(service?.image_url ?? null);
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
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      title: service?.title ?? "",
      slug: service?.slug ?? "",
      short_description: service?.short_description ?? "",
      description: service?.description ?? "",
      image_url: service?.image_url ?? "",
      icon_name: service?.icon_name ?? "",
      sort_order: service?.sort_order ?? "",
      is_active: service?.is_active ?? true
    }
  });
  const currentSlug = useWatch({ control, name: "slug" });
  const imageUrlValue = useWatch({ control, name: "image_url" });
  const visibleFormMessage = formMessage && (!formMessage.slug || formMessage.slug === currentSlug) ? formMessage.text : null;
  const showImageFieldError = Boolean(errors.image_url) && !String(imageUrlValue ?? "").trim();

  function clearStaleFormErrors() {
    setFormMessage(null);
  }

  const titleField = register("title", {
    onChange(event) {
      clearStaleFormErrors();
      clearErrors(["title", "slug"]);
      setValue("slug", slugify(event.target.value), { shouldDirty: true, shouldValidate: true });
    }
  });

  const shortDescriptionField = register("short_description", {
    onChange() {
      clearStaleFormErrors();
      clearErrors("short_description");
    }
  });

  const descriptionField = register("description", {
    onChange() {
      clearStaleFormErrors();
      clearErrors("description");
    }
  });

  const slugField = register("slug", {
    onChange() {
      clearStaleFormErrors();
      clearErrors("slug");
    }
  });

  const sortOrderField = register("sort_order", {
    onChange() {
      clearStaleFormErrors();
      clearErrors("sort_order");
    }
  });

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    clearStaleFormErrors();
    clearErrors("image_url");
    setImagePreview(URL.createObjectURL(file));
    setIsUploadingImage(true);

    try {
      if (pendingReplacement) {
        await pendingReplacement.rollbackNewImage();
      }

      const replacement = await replaceServiceImage(file, service?.image_url);
      setPendingReplacement(replacement);
      setValue("image_url", replacement.publicUrl, { shouldDirty: true, shouldValidate: true });
      setImagePreview(replacement.publicUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Hizmet görseli yüklenemedi.";
      setValue("image_url", "", { shouldDirty: true, shouldValidate: true });
      setImagePreview(service?.image_url ?? null);
      setFormMessage({ text: message });
    } finally {
      setIsUploadingImage(false);
    }
  }

  function submit(values: ServiceFormValues) {
    setFormMessage(null);
    clearErrors();

    startTransition(async () => {
      const currentReplacement = pendingReplacement;
      const result = await onSubmit(values);

      if (!result.success) {
        clearErrors("image_url");
        setFormMessage({ text: result.message, slug: values.slug });
        return;
      }

      await currentReplacement?.deleteOldImage();
      setPendingReplacement(null);

      if (!service) {
        reset({
          title: "",
          slug: "",
          short_description: "",
          description: "",
          image_url: "",
          icon_name: "",
          sort_order: "",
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
    setValue("image_url", service?.image_url ?? "", { shouldDirty: true, shouldValidate: true });
    setImagePreview(service?.image_url ?? null);
    onCancel?.();
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)}>
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Temel Bilgiler</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={service ? `title-${service.id}` : "title"}>
              Hizmet başlığı
            </label>
            <input className={inputClass} id={service ? `title-${service.id}` : "title"} {...titleField} />
            {errors.title ? <p className="mt-1 text-xs text-red-700">{errors.title.message}</p> : null}
          </div>
          <div>
            <label className={labelClass} htmlFor={service ? `slug-${service.id}` : "slug"}>
              Slug
            </label>
            <input className={inputClass} id={service ? `slug-${service.id}` : "slug"} readOnly {...slugField} />
            <p className="mt-1.5 text-xs text-slate-500">Slug hizmet başlığına göre otomatik oluşturulur.</p>
            {errors.slug ? <p className="mt-1 text-xs text-red-700">{errors.slug.message}</p> : null}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor={service ? `short-description-${service.id}` : "short-description"}>
            Kısa açıklama
          </label>
          <textarea
            className={textareaClass}
            id={service ? `short-description-${service.id}` : "short-description"}
            {...shortDescriptionField}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={service ? `description-${service.id}` : "description"}>
            Detay açıklama
          </label>
          <textarea
            className={textareaClass}
            id={service ? `description-${service.id}` : "description"}
            {...descriptionField}
          />
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Görsel</h3>
        <input type="hidden" {...register("image_url")} />
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-cyan-50/40 p-3">
          <div className="mb-3 flex aspect-[4/3] max-h-[220px] items-center justify-center overflow-hidden rounded-xl bg-white">
            <SafeImage
              alt={service?.title ?? "Hizmet görseli"}
              className="h-full w-full object-cover"
              fallbackClassName="flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-50 text-sm font-bold text-cyan-700"
              src={imagePreview}
            />
          </div>
          <input
            accept="image/jpeg,image/png,image/webp"
            className="block w-full text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-700 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-cyan-800"
            id={service ? `image-${service.id}` : "image"}
            onChange={handleImageChange}
            type="file"
          />
          {isUploadingImage ? <p className="mt-2 text-xs text-cyan-700">Görsel yükleniyor...</p> : null}
          {showImageFieldError ? <p className="mt-1 text-xs text-red-700">{errors.image_url?.message}</p> : null}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Görünürlük ve Sıralama</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
            <input className="h-4 w-4 rounded border-slate-300 text-cyan-700" type="checkbox" {...register("is_active")} />
            Aktif hizmet
          </label>
          <div>
            <label className={labelClass} htmlFor={service ? `sort-${service.id}` : "sort"}>
              Sıralama
            </label>
            <input
              className={inputClass}
              id={service ? `sort-${service.id}` : "sort"}
              min={1}
              placeholder="Boş bırakılırsa sona eklenir"
              type="number"
              {...sortOrderField}
            />
            {errors.sort_order ? <p className="mt-1 text-xs text-red-700">{errors.sort_order.message}</p> : null}
          </div>
        </div>
      </section>

      {visibleFormMessage ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{visibleFormMessage}</p> : null}

      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending || isUploadingImage}
          type="submit"
        >
          {isUploadingImage ? "Görsel yükleniyor..." : isPending ? "Kaydediliyor..." : service ? "Güncelle" : "Hizmet Ekle"}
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
