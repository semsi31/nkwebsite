"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type SiteChromeProps = {
  children: ReactNode;
  footer: ReactNode;
  header: ReactNode;
};

export function SiteChrome({ children, footer, header }: SiteChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const isImmersiveRoute = pathname === "/katalog";
  const isHomeRoute = pathname === "/";

  if (isAdminRoute) {
    return <main className="min-h-screen bg-slate-100 text-slate-900">{children}</main>;
  }

  if (isImmersiveRoute) {
    return (
      <div className="min-h-[100dvh] bg-slate-950 text-slate-900">
        {header}
        <main className="min-h-[100dvh] overflow-x-hidden pt-[calc(env(safe-area-inset-top)+7rem)] sm:pt-[calc(env(safe-area-inset-top)+8rem)]">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      {header}
      <main className={`flex-1 ${isHomeRoute ? "" : "pt-28 sm:pt-32"}`}>{children}</main>
      {footer}
    </div>
  );
}
