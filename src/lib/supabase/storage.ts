"use client";

import { createClient } from "@/lib/supabase/client";

const PRODUCT_IMAGE_BUCKET = "product-images";
const HERO_IMAGE_BUCKET = "hero-images";
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const INVALID_IMAGE_MESSAGE = "Sadece jpg, jpeg, png veya webp görsel yükleyebilirsiniz.";
const UPLOAD_ERROR_MESSAGE = "Ürün görseli yüklenemedi. Lütfen tekrar deneyin.";
const HERO_UPLOAD_ERROR_MESSAGE = "Slider görseli yüklenemedi. Lütfen tekrar deneyin.";

function getFileExtension(fileName: string): string {
  return fileName.split(".").pop()?.toLowerCase() ?? "";
}

function createImagePath(file: File): string {
  const extension = getFileExtension(file.name);
  const randomValue = crypto.randomUUID();

  return `${Date.now()}-${randomValue}.${extension}`;
}

async function uploadImageToBucket(file: File, bucket: string, uploadErrorMessage: string): Promise<string> {
  const extension = getFileExtension(file.name);
  const isAllowedType = ALLOWED_IMAGE_TYPES.includes(file.type);
  const isAllowedExtension = ALLOWED_EXTENSIONS.includes(extension);

  if (!isAllowedType || !isAllowedExtension) {
    throw new Error(INVALID_IMAGE_MESSAGE);
  }

  const supabase = createClient();
  const filePath = createImagePath(file);
  const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
    cacheControl: "3600",
    upsert: false
  });

  if (error) {
    throw new Error(uploadErrorMessage);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return data.publicUrl;
}

export async function uploadProductImage(file: File): Promise<string> {
  return uploadImageToBucket(file, PRODUCT_IMAGE_BUCKET, UPLOAD_ERROR_MESSAGE);
}

export async function uploadHeroImage(file: File): Promise<string> {
  return uploadImageToBucket(file, HERO_IMAGE_BUCKET, HERO_UPLOAD_ERROR_MESSAGE);
}
