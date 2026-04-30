"use client";

import { useState } from "react";

type SafeImageProps = {
  src: string | null;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  /** Boş veya hata durumunda gösterilecek kısa metin (varsayılan NK) */
  fallbackText?: string;
};

export function SafeImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  fallbackClassName = "flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-sm font-bold text-cyan-700 shadow-sm",
  fallbackText = "NK"
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <div className={fallbackClassName}>{fallbackText}</div>;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className={className} onError={() => setHasError(true)} src={src} />
  );
}
