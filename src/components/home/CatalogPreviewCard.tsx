"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function CatalogPreviewCard() {
  return (
    <motion.div
      className="mx-auto w-full max-w-[320px] lg:max-w-[430px] xl:max-w-[470px]"
      initial={false}
      style={{ perspective: 1200 }}
      whileHover="hover"
    >
      <motion.div
        className="group relative mx-auto"
        variants={{
          hover: {
            rotateX: 2,
            scale: 1.03,
            rotateY: -2
          }
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ rotateX: 2, rotateY: -8, transformStyle: "preserve-3d" }}
      >
        <div className="pointer-events-none absolute -inset-8 rounded-[2.8rem] bg-cyan-400/20 blur-3xl transition duration-200 group-hover:bg-cyan-300/30" />
        <div className="pointer-events-none absolute -bottom-10 left-8 right-8 h-16 rounded-full bg-slate-950/75 blur-2xl transition duration-200 group-hover:bg-cyan-950/80" />
        <div className="pointer-events-none absolute -right-3 -top-4 z-30 rounded-full border border-cyan-100/25 bg-slate-950/75 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-cyan-100 shadow-lg shadow-cyan-950/30 backdrop-blur">
          İNTERAKTİF FLIPBOOK
        </div>
        <Link
          className="relative block overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(229,249,246,0.9)_54%,rgba(207,238,255,0.88))] p-2 shadow-2xl shadow-cyan-950/55 transition duration-200 group-hover:shadow-cyan-900/70"
          href="/katalog"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.55rem] bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.88),transparent_14rem),linear-gradient(145deg,#eefdfb,#dbeafe_52%,#f8fafc)]">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 bg-gradient-to-r from-cyan-200/35 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/5 bg-gradient-to-l from-blue-300/25 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
            <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 flex w-5 flex-col justify-center gap-2 bg-gradient-to-l from-white/30 to-transparent px-1">
              <span className="h-px w-full bg-white/55" />
              <span className="h-px w-4/5 bg-white/45" />
              <span className="h-px w-full bg-white/35" />
              <span className="h-px w-3/4 bg-white/40" />
            </div>
            <div className="pointer-events-none absolute right-0 top-0 z-20 h-12 w-12 bg-[linear-gradient(135deg,rgba(255,255,255,0)_50%,rgba(255,255,255,0.72)_51%,rgba(207,250,254,0.88))] shadow-[-8px_8px_18px_rgba(8,47,73,0.12)]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="NK Hijyen dijital katalog önizlemesi"
              className="absolute inset-0 h-full w-full scale-105 object-cover transition duration-200 group-hover:scale-[1.09]"
              src="/catalog/catalog-cover.jpg"
            />
          </div>
        </Link>
        <p className="mt-5 text-center text-xs font-medium tracking-wide text-cyan-50/70">
          Sayfaları çevirerek inceleyin
        </p>
      </motion.div>
    </motion.div>
  );
}
