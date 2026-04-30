"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type ChangeEvent, useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import type { SiteSettingsActionState } from "@/app/admin/(protected)/settings/actions";
import { SiteLogo } from "@/components/common/SiteLogo";
import { replaceSiteAsset, type ImageReplacement } from "@/lib/supabase/storage";
import { siteSettingsSchema, type SiteSettingsFormValues } from "@/lib/validations/siteSettingsSchema";
import type { SiteSettings } from "@/types/siteSettings";

type SiteSettingsFormProps = {
  settings: SiteSettings;
  onSubmit: (values: SiteSettingsFormValues) => Promise<SiteSettingsActionState>;
};

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const textareaClass =
  "mt-1.5 min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-600";

function toFormValues(settings: SiteSettings): SiteSettingsFormValues {
  return {
    phone: settings.phone ?? "",
    whatsapp_phone: settings.whatsapp_phone ?? "",
    email: settings.email ?? "",
    address: settings.address ?? "",
    google_maps_url: settings.google_maps_url ?? "",
    google_maps_embed_url: settings.google_maps_embed_url ?? "",
    instagram_url: settings.instagram_url ?? "",
    logo_url: settings.logo_url ?? ""
  };
}

function getMessageClass(type: "success" | "error"): string {
  if (type === "success") {
    return "bg-green-50 text-green-700";
  }

  return "bg-red-50 text-red-700";
}

export function SiteSettingsForm({ settings, onSubmit }: SiteSettingsFormProps) {
  const [currentSettings, setCurrentSettings] = useState<SiteSettings>(settings);
  const [formMessage, setFormMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [logoNeedsSave, setLogoNeedsSave] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(settings.logo_url);
  const [pendingLogoReplacement, setPendingLogoReplacement] = useState<ImageReplacement | null>(null);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    formState: { errors, isDirty },
    handleSubmit,
    register,
    reset,
    setValue
  } = useForm<SiteSettingsFormValues>({
    resolver: zodResolver(siteSettingsSchema),
    defaultValues: toFormValues(settings)
  });

  useEffect(() => {
    if (!formMessage || formMessage.type !== "success") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFormMessage(null);
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [formMessage]);

  async function handleLogoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const localPreviewUrl = URL.createObjectURL(file);

    setFormMessage(null);
    setLogoPreview(localPreviewUrl);
    setLogoNeedsSave(true);
    setIsUploadingLogo(true);

    try {
      if (pendingLogoReplacement) {
        await pendingLogoReplacement.rollbackNewImage();
      }

      const replacement = await replaceSiteAsset(file, currentSettings.logo_url);
      setPendingLogoReplacement(replacement);
      setValue("logo_url", replacement.publicUrl, { shouldDirty: true, shouldValidate: true });
      setLogoPreview(replacement.publicUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Logo görseli yüklenemedi.";
      setValue("logo_url", currentSettings.logo_url ?? "", { shouldDirty: true, shouldValidate: true });
      setLogoPreview(currentSettings.logo_url);
      setLogoNeedsSave(false);
      setFormMessage({ text: message, type: "error" });
    } finally {
      URL.revokeObjectURL(localPreviewUrl);
      setIsUploadingLogo(false);
    }
  }

  function submit(values: SiteSettingsFormValues) {
    setFormMessage(null);

    startTransition(async () => {
      const currentReplacement = pendingLogoReplacement;
      const result = await onSubmit(values);

      if (result.success) {
        await currentReplacement?.deleteOldImage();
        setPendingLogoReplacement(null);
        setCurrentSettings(result.settings);
        reset(toFormValues(result.settings));
        setLogoPreview(result.settings.logo_url);
        setLogoNeedsSave(false);
      }

      setFormMessage({
        text: result.success ? "Ayarlar kaydedildi" : result.message,
        type: result.success ? "success" : "error"
      });
    });
  }

  const showSaveBar = isDirty || isUploadingLogo;
  const isSavingDisabled = isPending || isUploadingLogo || !isDirty;
  const saveButtonText = isUploadingLogo ? "Logo yükleniyor..." : isPending ? "Kaydediliyor..." : "Değişiklikleri Kaydet";

  return (
    <form className={`space-y-5 ${showSaveBar ? "pb-32" : ""}`} onSubmit={handleSubmit(submit)}>
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-950">Logo</h3>
          <p className="mt-1 text-xs text-slate-500">Header ve Footer’da kullanılacak site logosunu buradan yükleyin.</p>
        </div>

        <input type="hidden" {...register("logo_url")} />
        <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-cyan-200 bg-cyan-50/40 p-4 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm">
            <SiteLogo
              className="flex h-full w-full items-center justify-center overflow-hidden bg-white text-sm font-bold text-cyan-700"
              imageClassName="w-full h-full object-cover object-center scale-[1.08]"
              logoUrl={logoPreview}
            />
          </div>
          <div className="flex-1">
            <label className={labelClass} htmlFor="site-logo">
              Logo yükle
            </label>
            <input
              accept="image/jpeg,image/png,image/webp,image/svg+xml"
              className="mt-2 block w-full text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-700 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-cyan-800"
              id="site-logo"
              onChange={handleLogoChange}
              type="file"
            />
            {isUploadingLogo ? <p className="mt-2 text-xs text-cyan-700">Logo yükleniyor...</p> : null}
            {logoNeedsSave && isDirty ? (
              <p className="mt-2 text-xs font-medium text-cyan-800">Logo seçildiğinde kaydetmeniz gerekir</p>
            ) : null}
            {errors.logo_url ? <p className="mt-1 text-xs text-red-700">{errors.logo_url.message}</p> : null}
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-950">İletişim Bilgileri</h3>
          <p className="mt-1 text-xs text-slate-500">Public iletişim alanları ve WhatsApp CTA bağlantıları bu bilgilerden oluşur.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass}>Telefon</label>
            <input className={inputClass} placeholder="0534 304 11 31" {...register("phone")} />
          </div>
          <div>
            <label className={labelClass}>WhatsApp numarası</label>
            <input className={inputClass} placeholder="905343041131" {...register("whatsapp_phone")} />
          </div>
          <div>
            <label className={labelClass}>E-posta</label>
            <input className={inputClass} placeholder="mail@firma.com" type="email" {...register("email")} />
            {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email.message}</p> : null}
          </div>
          <div>
            <label className={labelClass}>Instagram linki</label>
            <input className={inputClass} placeholder="https://instagram.com/..." {...register("instagram_url")} />
            {errors.instagram_url ? <p className="mt-1 text-xs text-red-700">{errors.instagram_url.message}</p> : null}
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Adres</label>
            <textarea className={textareaClass} {...register("address")} />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Google Maps linki</label>
            <input className={inputClass} placeholder="https://maps.google.com/..." {...register("google_maps_url")} />
            {errors.google_maps_url ? <p className="mt-1 text-xs text-red-700">{errors.google_maps_url.message}</p> : null}
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Google Maps Embed Linki</label>
            <input
              className={inputClass}
              placeholder="https://www.google.com/maps/embed?pb=..."
              {...register("google_maps_embed_url")}
            />
            {errors.google_maps_embed_url ? (
              <p className="mt-1 text-xs text-red-700">{errors.google_maps_embed_url.message}</p>
            ) : null}
          </div>
        </div>
      </section>

      {formMessage ? (
        <p className={`fixed right-4 top-4 z-50 rounded-xl px-4 py-3 text-sm shadow-lg ${getMessageClass(formMessage.type)}`}>
          {formMessage.text}
        </p>
      ) : null}

      {showSaveBar ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:left-60">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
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
