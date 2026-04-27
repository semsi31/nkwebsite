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

  if (isAdminRoute) {
    return <main className="min-h-screen bg-slate-100 text-slate-900">{children}</main>;
  }

  if (isImmersiveRoute) {
    return <main className="h-screen overflow-hidden bg-slate-950 text-slate-900">{children}</main>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      {header}
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
}
