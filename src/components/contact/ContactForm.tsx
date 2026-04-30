"use client";

import { useState, useTransition } from "react";
import type { ContactMessageFormValues } from "@/lib/validations/contactMessageSchema";

type ContactMessageActionState = {
  success: boolean;
  message: string;
};

type ContactFormProps = {
  onSubmit: (values: ContactMessageFormValues) => Promise<ContactMessageActionState>;
};

const inputClass =
  "mt-2 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100";
const labelClass = "text-sm font-semibold text-slate-700";

export function ContactForm({ onSubmit }: ContactFormProps) {
  const [formValues, setFormValues] = useState<ContactMessageFormValues>({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [formMessage, setFormMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isPending, startTransition] = useTransition();

  function updateField(field: keyof ContactMessageFormValues, value: string) {
    setFormValues((currentValues) => ({ ...currentValues, [field]: value }));
  }

  function handleSubmit() {
    setFormMessage(null);

    startTransition(async () => {
      const result = await onSubmit(formValues);

      setFormMessage({ text: result.message, type: result.success ? "success" : "error" });

      if (result.success) {
        setFormValues({ name: "", phone: "", email: "", message: "" });
      }
    });
  }

  return (
    <form className="rounded-[2rem] border border-white bg-white/90 p-5 shadow-lg shadow-slate-200/70 sm:p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Ad Soyad</span>
          <input
            className={inputClass}
            name="name"
            onChange={(event) => updateField("name", event.target.value)}
            type="text"
            value={formValues.name}
          />
        </label>
        <label className="block">
          <span className={labelClass}>Telefon</span>
          <input
            className={inputClass}
            name="phone"
            onChange={(event) => updateField("phone", event.target.value)}
            type="tel"
            value={formValues.phone}
          />
        </label>
      </div>
      <label className="mt-4 block">
        <span className={labelClass}>E-posta</span>
        <input
          className={inputClass}
          name="email"
          onChange={(event) => updateField("email", event.target.value)}
          type="email"
          value={formValues.email}
        />
      </label>
      <label className="mt-4 block">
        <span className={labelClass}>Mesaj</span>
        <textarea
          className="mt-2 min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 sm:min-h-40"
          name="message"
          onChange={(event) => updateField("message", event.target.value)}
          value={formValues.message}
        />
      </label>

      {formMessage ? (
        <p className={`mt-4 rounded-xl px-4 py-3 text-sm ${formMessage.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {formMessage.text}
        </p>
      ) : null}

      <button
        className="mt-5 min-h-[44px] w-full rounded-full bg-cyan-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-700/20 transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        disabled={isPending}
        onClick={handleSubmit}
        type="button"
      >
        {isPending ? "Gönderiliyor..." : "Talep Gönder"}
      </button>
    </form>
  );
}
