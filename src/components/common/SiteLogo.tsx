"use client";

import { useState } from "react";

type SiteLogoProps = {
  logoUrl?: string | null;
  className?: string;
  imageClassName?: string;
};

export function SiteLogo({
  logoUrl,
  className = "flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white text-xs font-bold text-cyan-700 shadow-sm",
  imageClassName = "w-full h-full object-cover object-center scale-[1.08]"
}: SiteLogoProps) {
  const [erroredLogoUrl, setErroredLogoUrl] = useState<string | null>(null);

  if (logoUrl && erroredLogoUrl !== logoUrl) {
    return (
      <div className={className}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="NK Hijyen" className={imageClassName} onError={() => setErroredLogoUrl(logoUrl)} src={logoUrl} />
      </div>
    );
  }

  return <div className={className}>NK</div>;
}
