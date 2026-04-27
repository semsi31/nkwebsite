"use client";

import { forwardRef } from "react";
import { useState } from "react";

export const CatalogCover = forwardRef<HTMLDivElement>(function CatalogCover(_, ref) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <div
      className="flex h-full w-full select-none overflow-hidden bg-slate-950 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none]"
      ref={ref}
    >
      <div className="relative flex h-full w-full overflow-hidden bg-[radial-gradient(circle_at_18%_16%,rgba(34,211,238,0.36),transparent_18rem),radial-gradient(circle_at_82%_78%,rgba(16,185,129,0.24),transparent_22rem),linear-gradient(135deg,#020617,#0f172a_48%,#0f766e)] text-white">
        {!hasImageError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            draggable={false}
            onError={() => setHasImageError(true)}
            src="/catalog/catalog-cover.jpg"
          />
        ) : null}
      </div>
    </div>
  );
});
