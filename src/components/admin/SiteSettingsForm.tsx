"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import type { SiteSettingsActionState } from "@/app/admin/(protected)/settings/actions";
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

export function SiteSettingsForm({ settings, onSubmit }: SiteSettingsFormProps) {
  const [formMessage, setFormMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register
  } = useForm<SiteSettingsFormValues>({
    resolver: zodResolver(siteSettingsSchema),
    defaultValues: {
      phone: settings.phone ?? "",
      whatsapp_phone: settings.whatsapp_phone ?? "",
      email: settings.email ?? "",
      address: settings.address ?? "",
      google_maps_url: settings.google_maps_url ?? "",
      instagram_url: settings.instagram_url ?? ""
    }
  });

  function submit(values: SiteSettingsFormValues) {
    setFormMessage(null);

    startTransition(async () => {
      const result = await onSubmit(values);
      setFormMessage({ text: result.message, type: result.success ? "success" : "error" });
    });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)}>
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
        </div>
      </section>

      {formMessage ? (
        <p className={`rounded-xl px-4 py-3 text-sm ${formMessage.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {formMessage.text}
        </p>
      ) : null}

      <button
        className="rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Kaydediliyor..." : "Ayarları Güncelle"}
      </button>
    </form>
  );
}
