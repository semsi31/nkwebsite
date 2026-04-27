"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { whatsappUrl } from "@/lib/contact";
import type { HeroSlide } from "@/types/heroSlide";

type HeroSliderItem = {
  label: string;
  title: string;
  description: string;
  backgroundImage: string;
};

type HomeHeroSliderProps = {
  slides: HeroSlide[];
  whatsappPhone?: string | null;
};

const fallbackSlides: HeroSliderItem[] = [
  {
    label: "Gaziantep ve çevresine hizmet",
    title: "Endüstriyel temizlik ürünlerinde güvenilir tedarik",
    description:
      "Otel, restoran, okul, fabrika ve işletmeler için temizlik, hijyen ve sarf ürünlerini kategori bazlı inceleyin.",
    backgroundImage: "/hero/industrial-cleaning.jpg"
  }
];

const homeWhatsappMessage = "Merhaba, endüstriyel temizlik ürünleri hakkında bilgi almak istiyorum.";

function toHeroSliderItems(slides: HeroSlide[]): HeroSliderItem[] {
  if (slides.length === 0) {
    return fallbackSlides;
  }

  return slides.map((slide) => ({
    label: slide.label ?? "NK Hijyen",
    title: slide.title,
    description:
      slide.description ??
      "Endüstriyel temizlik ürünleri ve hijyen çözümleri için kurumsal ürünleri inceleyin.",
    backgroundImage: slide.background_image_url ?? ""
  }));
}

export function HomeHeroSlider({ slides, whatsappPhone }: HomeHeroSliderProps) {
  const sliderItems = useMemo(() => toHeroSliderItems(slides), [slides]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % sliderItems.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, sliderItems.length]);

  function goToPrevious() {
    setActiveIndex((index) => (index === 0 ? sliderItems.length - 1 : index - 1));
  }

  function goToNext() {
    setActiveIndex((index) => (index + 1) % sliderItems.length);
  }

  function markImageFailed(image: string) {
    setFailedImages((images) => (images.includes(image) ? images : [...images, image]));
  }

  return (
    <section
      className="relative min-h-[560px] overflow-hidden bg-slate-950 md:min-h-[620px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#020617,#0f766e_52%,#1e40af)]" />

      {sliderItems.map((slide, index) => {
        const isActive = index === activeIndex;
        const imageHasFailed = !slide.backgroundImage || failedImages.includes(slide.backgroundImage);

        return (
          <div
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              isActive ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
            key={`${slide.title}-${index}`}
          >
            {!imageHasFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition duration-700 ease-out ${
                  isActive ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
                onError={() => markImageFailed(slide.backgroundImage)}
                src={slide.backgroundImage}
              />
            ) : null}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(2,6,23,0.84),rgba(15,118,110,0.48),rgba(30,64,175,0.22))]" />
            <div className="absolute inset-0 bg-slate-950/20" />

            <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-16 sm:px-6 md:min-h-[620px] lg:px-8">
              <div
                className={`w-full transition-all duration-700 ease-out ${
                  isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                <div className="max-w-3xl">
                  <span className="inline-flex rounded-full border border-cyan-200/50 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-50 shadow-lg shadow-slate-950/20 backdrop-blur">
                    {slide.label}
                  </span>
                  <h1 className="mt-6 text-4xl font-bold tracking-tight text-white drop-shadow-2xl sm:text-5xl md:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-6 max-w-2xl text-base leading-8 text-cyan-50 drop-shadow-lg sm:text-lg md:text-xl">
                    {slide.description}
                  </p>

                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link
                      className="inline-flex justify-center rounded-full bg-cyan-500 px-7 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-400"
                      href="/urunler"
                    >
                      Ürünleri İncele
                    </Link>
                    <Link
                      className="inline-flex justify-center rounded-full border border-white/50 bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
                      href="/katalog"
                    >
                      Kataloğu Gör
                    </Link>
                    <a
                      className="inline-flex justify-center rounded-full bg-emerald-500 px-7 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-400"
                      href={whatsappUrl(whatsappPhone, homeWhatsappMessage)}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      WhatsApp ile İletişime Geç
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <button
            aria-label="Önceki slayt"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-2xl leading-none text-white backdrop-blur transition hover:bg-white/20"
            onClick={goToPrevious}
            type="button"
          >
            ‹
          </button>
          <button
            aria-label="Sonraki slayt"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-2xl leading-none text-white backdrop-blur transition hover:bg-white/20"
            onClick={goToNext}
            type="button"
          >
            ›
          </button>
          <div className="pointer-events-auto flex gap-2">
            {sliderItems.map((slide, index) => (
              <button
                aria-label={`${slide.title} slaytına git`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-10 bg-cyan-300" : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
                key={`${slide.title}-dot-${index}`}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
