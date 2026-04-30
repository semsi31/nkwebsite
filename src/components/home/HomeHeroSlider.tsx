"use client";

import { useEffect, useMemo, useState } from "react";
import type { HeroSlide } from "@/types/heroSlide";

const slideIntervalMs = 4000;

type HeroSliderItem = {
  title: string;
  description: string;
  backgroundImage: string;
};

type HomeHeroSliderProps = {
  slides: HeroSlide[];
};

const fallbackSlides: HeroSliderItem[] = [
  {
    title: "Endüstriyel temizlik ürünlerinde güvenilir tedarik",
    description:
      "Otel, restoran, okul, fabrika ve işletmeler için temizlik, hijyen ve sarf ürünlerini kategori bazlı inceleyin.",
    backgroundImage: "/hero/industrial-cleaning.jpg"
  }
];

function toHeroSliderItems(slides: HeroSlide[]): HeroSliderItem[] {
  if (slides.length === 0) {
    return fallbackSlides;
  }

  return slides.map((slide) => ({
    title: slide.title,
    description:
      slide.description ??
      "Endüstriyel temizlik ürünleri ve hijyen çözümleri için kurumsal ürünleri inceleyin.",
    backgroundImage: slide.background_image_url ?? ""
  }));
}

export function HomeHeroSlider({ slides }: HomeHeroSliderProps) {
  const sliderItems = useMemo(() => toHeroSliderItems(slides), [slides]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  useEffect(() => {
    if (sliderItems.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % sliderItems.length);
    }, slideIntervalMs);

    return () => window.clearInterval(timer);
  }, [sliderItems.length]);

  function markImageFailed(image: string) {
    setFailedImages((images) => (images.includes(image) ? images : [...images, image]));
  }

  return (
    <section className="relative min-h-[520px] overflow-hidden bg-slate-950 md:min-h-[620px]">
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

            <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-4 pb-16 pt-32 sm:px-6 md:min-h-[620px] md:py-16 lg:px-8">
              <div
                className={`w-full transition-all duration-700 ease-out ${
                  isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                <div className="max-w-3xl">
                  <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-2xl sm:text-5xl md:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-cyan-50 drop-shadow-lg sm:text-lg md:text-xl md:leading-8">
                    {slide.description}
                  </p>
                </div>

              </div>
            </div>
          </div>
        );
      })}

      {sliderItems.length > 1 ? (
        <div className="absolute inset-x-0 bottom-8 z-20">
          <div className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
            <div className="flex rounded-full border border-white/15 bg-slate-950/25 p-2 shadow-2xl shadow-slate-950/20 backdrop-blur">
              {sliderItems.map((slide, index) => (
                <span
                  aria-label={`${slide.title} görsel göstergesi`}
                  className={`mx-1 h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "w-9 bg-cyan-300" : "w-2.5 bg-white/60"
                  }`}
                  key={`${slide.title}-indicator-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
