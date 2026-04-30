"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type ChangeEvent, useEffect, useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { ProductActionState } from "@/app/admin/(protected)/products/actions";
import { SafeImage } from "@/components/ui/SafeImage";
import { replaceProductImage, type ImageReplacement } from "@/lib/supabase/storage";
import { slugify } from "@/lib/utils/slugify";
import { productSchema, type ProductFormValues } from "@/lib/validations/productSchema";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

type ProductFormProps = {
  activeCategories: Category[];
  product?: Product;
  onSubmit: (values: ProductFormValues) => Promise<ProductActionState>;
  onSuccess?: (message: string) => void;
  onCancel?: () => void;
};

type FormMessage = {
  text: string;
  slug?: string;
};

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-600";

export function ProductForm({
  activeCategories,
  product,
  onSubmit,
  onSuccess,
  onCancel
}: ProductFormProps) {
  const [formMessage, setFormMessage] = useState<FormMessage | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(product?.image_url ?? null);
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
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      category_id: product?.category_id ?? "",
      name: product?.name ?? "",
      slug: product?.slug ?? "",
      description: product?.description ?? "",
      image_url: product?.image_url ?? "",
      is_featured: product?.is_featured ?? false,
      show_in_catalog: product?.show_in_catalog ?? true,
      is_active: product?.is_active ?? true
    }
  });
  const currentSlug = useWatch({ control, name: "slug" });
  const imageUrlValue = useWatch({ control, name: "image_url" });
  const visibleFormMessage = formMessage && (!formMessage.slug || formMessage.slug === currentSlug) ? formMessage.text : null;
  const showImageFieldError = Boolean(errors.image_url) && !String(imageUrlValue ?? "").trim();

  function clearStaleFormErrors() {
    setFormMessage(null);
  }

  const nameField = register("name", {
    onChange(event) {
      clearStaleFormErrors();
      clearErrors(["name", "slug"]);
      setValue("slug", slugify(event.target.value), { shouldDirty: true, shouldValidate: true });
    }
  });

  const categoryField = register("category_id", {
    onChange() {
      clearStaleFormErrors();
      clearErrors("category_id");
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

      const replacement = await replaceProductImage(file, product?.image_url);
      setPendingReplacement(replacement);
      setValue("image_url", replacement.publicUrl, { shouldDirty: true, shouldValidate: true });
      setImagePreview(replacement.publicUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Ürün görseli yüklenemedi.";
      setValue("image_url", "", { shouldDirty: true, shouldValidate: true });
      setImagePreview(product?.image_url ?? null);
      setFormMessage({ text: message });
    } finally {
      setIsUploadingImage(false);
    }
  }

  function submit(values: ProductFormValues) {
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

      if (!product) {
        reset({
          category_id: "",
          name: "",
          slug: "",
          description: "",
          image_url: "",
          is_featured: false,
          show_in_catalog: true,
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
    setValue("image_url", product?.image_url ?? "", { shouldDirty: true, shouldValidate: true });
    setImagePreview(product?.image_url ?? null);
    onCancel?.();
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)}>
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Temel Bilgiler</h3>
        <div>
          <label className={labelClass}>Kategori</label>
          <select className={inputClass} {...categoryField}>
            <option value="">Kategori seçin</option>
            {activeCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {errors.category_id ? <p className="mt-1 text-xs text-red-700">{errors.category_id.message}</p> : null}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass}>Ürün adı</label>
            <input className={inputClass} {...nameField} />
            {errors.name ? <p className="mt-1 text-xs text-red-700">{errors.name.message}</p> : null}
          </div>
          <div>
            <label className={labelClass}>Slug</label>
            <input className={inputClass} readOnly {...slugField} />
            <p className="mt-1.5 text-xs text-slate-500">Slug ürün adına göre otomatik oluşturulur.</p>
            {errors.slug ? <p className="mt-1 text-xs text-red-700">{errors.slug.message}</p> : null}
          </div>
        </div>

        <div>
          <label className={labelClass}>Açıklama</label>
          <textarea className="mt-1.5 min-h-28 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100" {...descriptionField} />
          <p className="mt-1.5 text-xs text-slate-500">
            Bu açıklama ürün kartında kısaltılarak, detay sayfasında tam olarak gösterilir.
          </p>
          {errors.description ? <p className="mt-1 text-xs text-red-700">{errors.description.message}</p> : null}
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Görsel</h3>
        <input type="hidden" {...register("image_url")} />
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-cyan-50/40 p-3">
          <div className="mb-3 flex aspect-[4/3] max-h-[220px] items-center justify-center overflow-hidden rounded-xl bg-white">
            <SafeImage
              alt={product?.name ?? "Ürün görseli"}
              className="h-full w-full object-contain"
              fallbackClassName="flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-50 text-sm font-bold text-cyan-700"
              src={imagePreview}
            />
          </div>
          <input
            accept="image/jpeg,image/png,image/webp"
            className="block w-full text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-700 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-cyan-800"
            onChange={handleImageChange}
            type="file"
          />
          {isUploadingImage ? <p className="mt-2 text-xs text-cyan-700">Görsel yükleniyor...</p> : null}
          {showImageFieldError ? <p className="mt-1 text-xs text-red-700">{errors.image_url?.message}</p> : null}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Görünürlük</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
            <input className="h-4 w-4 rounded border-slate-300 text-cyan-700" type="checkbox" {...register("is_active")} />
            Aktif ürün
          </label>
          <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
            <input className="h-4 w-4 rounded border-slate-300 text-cyan-700" type="checkbox" {...register("show_in_catalog")} />
            Katalogda göster
          </label>
          <label className="flex items-center gap-3 self-end text-sm font-medium text-slate-700">
            <input className="h-4 w-4 rounded border-slate-300 text-cyan-700" type="checkbox" {...register("is_featured")} />
            Öne çıkan
          </label>
        </div>
      </section>

      {visibleFormMessage ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{visibleFormMessage}</p> : null}

      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending || isUploadingImage}
          type="submit"
        >
          {isUploadingImage ? "Görsel yükleniyor..." : isPending ? "Kaydediliyor..." : product ? "Güncelle" : "Ürün Ekle"}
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
