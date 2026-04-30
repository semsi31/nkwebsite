"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { CategoryActionState } from "@/app/admin/(protected)/categories/actions";
import { slugify } from "@/lib/utils/slugify";
import { categorySchema, type CategoryFormValues } from "@/lib/validations/categorySchema";
import type { Category } from "@/types/category";

type CategoryFormProps = {
  category?: Category;
  onSubmit: (values: CategoryFormValues) => Promise<CategoryActionState>;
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
  "mt-1.5 min-h-20 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100";
const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-600";

export function CategoryForm({ category, onSubmit, onSuccess, onCancel }: CategoryFormProps) {
  const [formMessage, setFormMessage] = useState<FormMessage | null>(null);
  const [isPending, startTransition] = useTransition();
  const {
    clearErrors,
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setValue
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name ?? "",
      slug: category?.slug ?? "",
      description: category?.description ?? "",
      is_active: category?.is_active ?? true
    }
  });
  const currentSlug = useWatch({ control, name: "slug" });
  const visibleFormMessage = formMessage && (!formMessage.slug || formMessage.slug === currentSlug) ? formMessage.text : null;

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

  function submit(values: CategoryFormValues) {
    setFormMessage(null);
    clearErrors();

    startTransition(async () => {
      const result = await onSubmit(values);

      if (!result.success) {
        setFormMessage({ text: result.message, slug: values.slug });
        return;
      }

      if (!category) {
        reset({
          name: "",
          slug: "",
          description: "",
          is_active: true
        });
      }

      onSuccess?.(result.message);
    });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)}>
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Temel Bilgiler</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={category ? `name-${category.id}` : "name"}>
              Kategori adı
            </label>
            <input className={inputClass} id={category ? `name-${category.id}` : "name"} {...nameField} />
            {errors.name ? <p className="mt-1 text-xs text-red-700">{errors.name.message}</p> : null}
          </div>
          <div>
            <label className={labelClass} htmlFor={category ? `slug-${category.id}` : "slug"}>
              Slug
            </label>
            <input className={inputClass} id={category ? `slug-${category.id}` : "slug"} readOnly {...slugField} />
            <p className="mt-1.5 text-xs text-slate-500">Slug kategori adına göre otomatik oluşturulur.</p>
            {errors.slug ? <p className="mt-1 text-xs text-red-700">{errors.slug.message}</p> : null}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor={category ? `description-${category.id}` : "description"}>
            Açıklama
          </label>
          <textarea
            className={textareaClass}
            id={category ? `description-${category.id}` : "description"}
            {...descriptionField}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-bold text-slate-950">Görünürlük</h3>
        <label className="mt-4 flex items-center gap-3 text-sm font-medium text-slate-700">
          <input className="h-4 w-4 rounded border-slate-300 text-cyan-700" type="checkbox" {...register("is_active")} />
          Aktif kategori
        </label>
      </section>

      {visibleFormMessage ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{visibleFormMessage}</p> : null}

      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          type="submit"
        >
          {isPending ? "Kaydediliyor..." : category ? "Güncelle" : "Kategori Ekle"}
        </button>
        {onCancel ? (
          <button
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={onCancel}
            type="button"
          >
            Vazgeç
          </button>
        ) : null}
      </div>
    </form>
  );
}
