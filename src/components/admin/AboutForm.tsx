"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ChangeEvent } from "react";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import type { AboutPageActionState } from "@/app/admin/(protected)/about/actions";
import { AboutImageUpload } from "@/components/admin/AboutImageUpload";
import { replaceAboutPageImage, type ImageReplacement } from "@/lib/supabase/storage";
import { aboutPageSchema, type AboutPageFormValues } from "@/lib/validations/aboutPageSchema";
import type { AboutPageRow } from "@/types/aboutPage";

type AboutFormProps = {
  initialRow: AboutPageRow | null;
  loadError: string | null;
  onSubmit: (values: AboutPageFormValues) => Promise<AboutPageActionState>;
};

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const textareaClass =
  "mt-1.5 min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-600";

function getMessageClass(type: "success" | "error"): string {
  if (type === "success") {
    return "bg-green-50 text-green-700";
  }

  return "bg-red-50 text-red-700";
}

function toAboutPageFormValues(row: AboutPageRow | null): AboutPageFormValues {
  return {
    eyebrow: row?.eyebrow ?? "",
    title: row?.title ?? "",
    subtitle: row?.subtitle ?? "",
    main_title: row?.main_title ?? "",
    main_description: row?.main_description ?? "",
    image_url: row?.image_url ?? "",
    image_alt: row?.image_alt ?? "",
    is_active: row?.is_active ?? true
  };
}

export function AboutForm({ initialRow, loadError, onSubmit }: AboutFormProps) {
  const [currentRow, setCurrentRow] = useState<AboutPageRow | null>(initialRow);
  const [formMessage, setFormMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(initialRow?.image_url ?? null);
  const [pendingReplacement, setPendingReplacement] = useState<ImageReplacement | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    clearErrors,
    formState: { errors, isDirty },
    handleSubmit,
    register,
    reset,
    setValue
  } = useForm<AboutPageFormValues>({
    resolver: zodResolver(aboutPageSchema),
    defaultValues: toAboutPageFormValues(initialRow)
  });

  useEffect(() => {
    if (!imagePreview?.startsWith("blob:")) {
      return;
    }

    const blobUrl = imagePreview;

    return () => {
      URL.revokeObjectURL(blobUrl);
    };
  }, [imagePreview]);

  useEffect(() => {
    if (!formMessage || formMessage.type !== "success") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFormMessage(null);
    }, 3500);

    return () => window.clearTimeout(timeoutId);
  }, [formMessage]);

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setFormMessage(null);
    clearErrors("image_url");
    setImagePreview(URL.createObjectURL(file));
    setIsUploadingImage(true);

    try {
      if (pendingReplacement) {
        await pendingReplacement.rollbackNewImage();
      }

      const replacement = await replaceAboutPageImage(file, currentRow?.image_url ?? null);
      setPendingReplacement(replacement);
      setValue("image_url", replacement.publicUrl, { shouldDirty: true, shouldValidate: true });
      setImagePreview(replacement.publicUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Görsel yüklenemedi.";
      setValue("image_url", currentRow?.image_url ?? "", { shouldDirty: true, shouldValidate: true });
      setImagePreview(currentRow?.image_url ?? null);
      setFormMessage({ text: message, type: "error" });
    } finally {
      setIsUploadingImage(false);
    }
  }

  function submit(values: AboutPageFormValues) {
    setFormMessage(null);

    startTransition(async () => {
      const replacement = pendingReplacement;
      const result = await onSubmit(values);

      if (result.success) {
        await replacement?.deleteOldImage();
        setPendingReplacement(null);
        setCurrentRow(result.row);
        reset(toAboutPageFormValues(result.row));
        setImagePreview(result.row.image_url ?? null);
        setFormMessage({ text: result.message, type: "success" });

        return;
      }

      setFormMessage({ text: result.message, type: "error" });
    });
  }

  const showSaveBar = isDirty || isUploadingImage;
  const isSavingDisabled = isPending || isUploadingImage || !isDirty;
  const saveButtonText = isUploadingImage ? "Görsel yükleniyor..." : isPending ? "Kaydediliyor..." : "Kaydet";

  return (
    <form className={`space-y-5 ${showSaveBar ? "pb-32" : ""}`} onSubmit={handleSubmit(submit)}>
      {loadError ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{loadError}</p>
      ) : null}

      <input type="hidden" {...register("image_url")} />

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-950">Bölüm 1 — Hero içeriği</h3>
          <p className="mt-1 text-xs text-slate-500">Sayfanın üst bölümünde görünen kısa giriş metinleri.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelClass} htmlFor="about-eyebrow">
              Üst etiket / eyebrow
            </label>
            <input className={inputClass} id="about-eyebrow" {...register("eyebrow")} />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass} htmlFor="about-title">
              Ana başlık
            </label>
            <input className={inputClass} id="about-title" {...register("title")} />
            {errors.title ? <p className="mt-1 text-xs text-red-700">{errors.title.message}</p> : null}
          </div>
          <div className="md:col-span-2">
            <label className={labelClass} htmlFor="about-subtitle">
              Kısa açıklama / subtitle
            </label>
            <textarea className={textareaClass} id="about-subtitle" {...register("subtitle")} />
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-950">Bölüm 2 — Ana içerik</h3>
          <p className="mt-1 text-xs text-slate-500">Görsel ve metin yan yana bölümü.</p>
        </div>
        <div>
          <label className={labelClass} htmlFor="about-main-title">
            Ana içerik başlığı
          </label>
          <input className={inputClass} id="about-main-title" {...register("main_title")} />
        </div>
        <div>
          <label className={labelClass} htmlFor="about-main-desc">
            Ana açıklama
          </label>
          <textarea className={textareaClass} id="about-main-desc" rows={5} {...register("main_description")} />
        </div>
        <AboutImageUpload
          altFieldId="about-image-alt"
          imageAltRegister={register("image_alt")}
          inputId="about-image-file"
          isUploading={isUploadingImage}
          onFileChange={handleImageChange}
          previewUrl={imagePreview}
        />
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-950">Bölüm 3 — Yayın durumu</h3>
        </div>
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input className="h-4 w-4 rounded border-slate-300 text-cyan-700" type="checkbox" {...register("is_active")} />
          Aktif (public sayfada göster)
        </label>
      </section>

      {formMessage ? (
        <p
          className={`fixed right-4 top-4 z-50 max-w-md rounded-xl px-4 py-3 text-sm shadow-lg ${getMessageClass(formMessage.type)}`}
        >
          {formMessage.text}
        </p>
      ) : null}

      {showSaveBar ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:left-60">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-900">Kaydedilmemiş değişiklikler var</p>
            <button
              className="shrink-0 rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSavingDisabled}
              type="submit"
            >
              {saveButtonText}
            </button>
          </div>
        </div>
      ) : null}
    </form>
  );
}
