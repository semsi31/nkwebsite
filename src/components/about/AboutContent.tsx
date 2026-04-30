"use client";

import { SafeImage } from "@/components/ui/SafeImage";

type AboutContentProps = {
  mainTitle: string;
  mainDescription: string;
  imageUrl: string | null;
  imageAlt: string;
};

export function AboutContent({
  mainTitle,
  mainDescription,
  imageUrl,
  imageAlt
}: AboutContentProps) {
  const hasImage = Boolean(imageUrl);

  return (
    <section className={`mt-8 grid gap-8 lg:mt-10 lg:items-center lg:gap-12 ${hasImage ? "lg:grid-cols-2" : ""}`}>
      {hasImage ? (
        <div>
          <div className="aspect-[4/3] max-h-[420px] w-full overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-sm">
            <SafeImage
              alt={imageAlt || "Hakkımızda görseli"}
              className="h-full w-full object-cover"
              fallbackClassName="flex h-full min-h-[180px] w-full items-center justify-center bg-slate-50 px-6 text-center text-xs font-medium leading-snug text-slate-500"
              fallbackText="Görsel yüklenemedi"
              src={imageUrl}
            />
          </div>
        </div>
      ) : null}

      <div className={hasImage ? "" : "max-w-3xl"}>
        <h2 className="text-2xl font-bold tracking-tight text-slate-950">{mainTitle}</h2>
        {mainDescription ? (
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">{mainDescription}</p>
        ) : null}
      </div>
    </section>
  );
}
