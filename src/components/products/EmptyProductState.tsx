import Link from "next/link";

export function EmptyProductState() {
  return (
    <div className="mx-auto max-w-[520px] rounded-[1.75rem] border border-cyan-100/80 bg-gradient-to-br from-white via-cyan-50/60 to-teal-50/70 px-6 py-7 text-center shadow-lg shadow-cyan-950/5 sm:px-8 sm:py-9">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-100 bg-white text-cyan-700 shadow-sm shadow-cyan-950/5">
        <svg
          aria-hidden="true"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="m21 8-9-5-9 5 9 5 9-5Z" />
          <path d="M3 8v8l9 5 9-5V8" />
          <path d="M12 13v8" />
          <path d="m7.5 10.5 9-5" />
        </svg>
      </div>

      <h2 className="mt-5 text-xl font-bold text-slate-950">
        Bu kategoride ürün bulunmuyor
      </h2>
      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
        Bu kategoriye ait aktif ürünler yakında eklenecektir. Diğer kategorileri
        inceleyerek ürün gruplarımızı keşfedebilirsiniz.
      </p>

      <div className="mt-6 flex justify-center">
        <Link
          className="inline-flex items-center justify-center rounded-full bg-cyan-700 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-cyan-900/15 transition hover:bg-cyan-800"
          href="/urunler"
        >
          Tüm Ürünleri Gör
        </Link>
      </div>
    </div>
  );
}
