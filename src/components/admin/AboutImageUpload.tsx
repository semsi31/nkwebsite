"use client";

import type { ChangeEvent } from "react";
import { SafeImage } from "@/components/ui/SafeImage";

const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-600";

type AboutImageUploadProps = {
  previewUrl: string | null;
  isUploading: boolean;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  inputId: string;
};

export function AboutImageUpload({
  previewUrl,
  isUploading,
  onFileChange,
  inputId
}: AboutImageUploadProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-dashed border-cyan-200 bg-cyan-50/40 p-3">
        <div className="mb-3 flex aspect-[4/3] max-h-[280px] items-center justify-center overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-sm">
          <SafeImage
            alt="Hakkımızda önizleme"
            className="h-full w-full object-cover"
            fallbackClassName="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-50 px-4 text-center text-xs font-medium text-slate-500"
            src={previewUrl}
          />
        </div>
        <label className={labelClass} htmlFor={inputId}>
          Görsel yükle
        </label>
        <input
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          className="mt-2 block w-full text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-700 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-cyan-800"
          id={inputId}
          onChange={onFileChange}
          type="file"
        />
        {isUploading ? <p className="mt-2 text-xs text-cyan-700">Görsel yükleniyor...</p> : null}
      </div>
    </div>
  );
}
