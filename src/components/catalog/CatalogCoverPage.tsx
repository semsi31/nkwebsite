import Image from "next/image";
import { SiteLogo } from "@/components/common/SiteLogo";
import { CatalogPageFrame } from "@/components/catalog/CatalogPageFrame";

export function CatalogCoverPage() {
  return (
    <CatalogPageFrame
      className="rounded-l-2xl"
      innerClassName="relative flex bg-slate-950 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(34,211,238,0.34),transparent_18rem),radial-gradient(circle_at_82%_78%,rgba(16,185,129,0.24),transparent_22rem),linear-gradient(135deg,#020617,#0f172a_48%,#0f766e)]" />
      <Image
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        fill
        priority
        src="/catalog/catalog-cover.jpg"
      />
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-8">
        <SiteLogo
          className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white/95 text-base font-black text-cyan-800 shadow-lg"
          imageClassName="h-full w-full object-cover"
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.32em] text-cyan-100">Ürün Kataloğu</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight">NK Hijyen</h1>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/78">
            Kurumsal temizlik ürünleri ve hijyen çözümleri kataloğu.
          </p>
        </div>
      </div>
    </CatalogPageFrame>
  );
}
