"use client";

import { SafeImage } from "@/components/ui/SafeImage";

type AboutContentProps = {
  mainTitle: string;
  mainDescription: string;
  imageUrl: string | null;
  imageAlt: string;
  imageOverlayText: string | null;
};

export function AboutContent({
  mainTitle,
  mainDescription,
  imageUrl,
  imageAlt,
  imageOverlayText
}: AboutContentProps) {
  const hasImage = Boolean(imageUrl);

  return (
    <section className={`grid gap-8 lg:items-center lg:gap-12 ${hasImage ? "lg:grid-cols-2" : ""}`}>
      {hasImage ? (
        <div>
          <div className="relative aspect-[4/3] max-h-[420px] w-full overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-sm">
            <SafeImage
              alt={imageAlt || "Hakkımızda görseli"}
              className="h-full w-full object-cover"
              fallbackClassName="flex h-full min-h-[180px] w-full items-center justify-center bg-slate-50 px-6 text-center text-xs font-medium leading-snug text-slate-500"
              fallbackText="Görsel yüklenemedi"
              src={imageUrl}
            />
            {imageOverlayText ? (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent p-5 text-white">
                <p className="translate-y-0 text-base font-bold leading-6 opacity-100 motion-safe:animate-[about-overlay-rise_850ms_ease-out] sm:text-lg">
                  {imageOverlayText}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className={hasImage ? "" : "max-w-3xl"}>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{mainTitle}</h1>
        {mainDescription ? (
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">{mainDescription}</p>
        ) : null}
      </div>
    </section>
  );
}
