import type { ReactNode } from "react";

type CatalogPageFrameProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function CatalogPageFrame({ children, className = "", innerClassName = "" }: CatalogPageFrameProps) {
  return (
    <article
      className={`aspect-[3/4] w-full overflow-hidden border border-slate-100 bg-white shadow-sm ${className}`}
    >
      <div className={`h-full w-full overflow-hidden ${innerClassName}`}>{children}</div>
    </article>
  );
}
