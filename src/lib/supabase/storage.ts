"use client";

import { createClient } from "@/lib/supabase/client";

const PRODUCT_IMAGE_BUCKET = "product-images";
const CATEGORY_IMAGE_BUCKET = "category-images";
const HERO_IMAGE_BUCKET = "hero-images";
const SERVICE_IMAGE_BUCKET = "service-images";
const SITE_ASSETS_BUCKET = "site-assets";
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "svg"];
const INVALID_IMAGE_MESSAGE = "Sadece jpg, jpeg, png, webp veya svg görsel yükleyebilirsiniz.";
const UPLOAD_ERROR_MESSAGE = "Ürün görseli yüklenemedi. Lütfen tekrar deneyin.";
const CATEGORY_UPLOAD_ERROR_MESSAGE = "Kategori görseli yüklenemedi. Lütfen tekrar deneyin.";
const HERO_UPLOAD_ERROR_MESSAGE = "Slider görseli yüklenemedi. Lütfen tekrar deneyin.";
const SERVICE_UPLOAD_ERROR_MESSAGE = "Hizmet görseli yüklenemedi. Lütfen tekrar deneyin.";
const SITE_ASSET_UPLOAD_ERROR_MESSAGE = "Logo görseli yüklenemedi. Lütfen tekrar deneyin.";
const ABOUT_PAGE_UPLOAD_ERROR_MESSAGE = "Hakkımızda görseli yüklenemedi. Lütfen tekrar deneyin.";

export type ImageReplacement = {
  publicUrl: string;
  deleteOldImage: () => Promise<void>;
  rollbackNewImage: () => Promise<void>;
};

function getFileExtension(fileName: string): string {
  return fileName.split(".").pop()?.toLowerCase() ?? "";
}

function createSafeFileName(fileName: string): string {
  const extension = getFileExtension(fileName);
  const baseName = fileName
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const safeBaseName = baseName || "logo";

  return `${safeBaseName}.${extension}`;
}

function createImagePath(folder: string, file: File): string {
  const normalizedFolder = folder.replace(/^\/+|\/+$/g, "");
  const fileName = `${crypto.randomUUID()}-${createSafeFileName(file.name)}`;

  return normalizedFolder ? `${normalizedFolder}/${fileName}` : fileName;
}

function validateImageFile(file: File): void {
  const extension = getFileExtension(file.name);
  const isAllowedType = ALLOWED_IMAGE_TYPES.includes(file.type);
  const isAllowedExtension = ALLOWED_EXTENSIONS.includes(extension);

  if (!isAllowedType || !isAllowedExtension) {
    throw new Error(INVALID_IMAGE_MESSAGE);
  }
}

function getStoragePathFromPublicUrl(publicUrl: string, bucketName: string): string | null {
  if (!publicUrl || publicUrl.startsWith("/")) {
    return null;
  }

  try {
    const url = new URL(publicUrl);
    const marker = `/storage/v1/object/public/${bucketName}/`;
    const markerIndex = url.pathname.indexOf(marker);

    if (markerIndex === -1) {
      return null;
    }

    return decodeURIComponent(url.pathname.slice(markerIndex + marker.length));
  } catch {
    return null;
  }
}

export async function uploadImageToBucket(bucketName: string, folder: string, file: File): Promise<string> {
  validateImageFile(file);

  const supabase = createClient();
  const filePath = createImagePath(folder, file);
  const { error } = await supabase.storage.from(bucketName).upload(filePath, file, {
    cacheControl: "3600",
    upsert: false
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);

  return data.publicUrl;
}

export async function deleteImageFromPublicUrl(publicUrl: string | null | undefined, bucketName: string): Promise<void> {
  if (!publicUrl) {
    return;
  }

  const filePath = getStoragePathFromPublicUrl(publicUrl, bucketName);

  if (!filePath) {
    return;
  }

  const supabase = createClient();
  const { error } = await supabase.storage.from(bucketName).remove([filePath]);

  if (error) {
    throw new Error(error.message);
  }
}

export async function replaceImageInBucket(
  bucketName: string,
  folder: string,
  newFile: File,
  oldPublicUrl: string | null | undefined
): Promise<ImageReplacement> {
  const publicUrl = await uploadImageToBucket(bucketName, folder, newFile);

  return {
    publicUrl,
    async deleteOldImage() {
      try {
        await deleteImageFromPublicUrl(oldPublicUrl, bucketName);
      } catch (error) {
        console.warn("Eski görsel silinemedi:", error);
      }
    },
    async rollbackNewImage() {
      try {
        await deleteImageFromPublicUrl(publicUrl, bucketName);
      } catch (error) {
        console.warn("Yeni yüklenen görsel geri silinemedi:", error);
      }
    }
  };
}

export async function uploadProductImage(file: File): Promise<string> {
  try {
    return await uploadImageToBucket(PRODUCT_IMAGE_BUCKET, "products", file);
  } catch (error) {
    const message = error instanceof Error ? error.message : UPLOAD_ERROR_MESSAGE;

    throw new Error(`${UPLOAD_ERROR_MESSAGE} (${message})`);
  }
}

export async function uploadCategoryImage(file: File): Promise<string> {
  try {
    return await uploadImageToBucket(CATEGORY_IMAGE_BUCKET, "categories", file);
  } catch (error) {
    const message = error instanceof Error ? error.message : CATEGORY_UPLOAD_ERROR_MESSAGE;

    throw new Error(`${CATEGORY_UPLOAD_ERROR_MESSAGE} (${message})`);
  }
}

export async function uploadHeroImage(file: File): Promise<string> {
  try {
    return await uploadImageToBucket(HERO_IMAGE_BUCKET, "hero", file);
  } catch (error) {
    const message = error instanceof Error ? error.message : HERO_UPLOAD_ERROR_MESSAGE;

    throw new Error(`${HERO_UPLOAD_ERROR_MESSAGE} (${message})`);
  }
}

export async function uploadServiceImage(file: File): Promise<string> {
  try {
    return await uploadImageToBucket(SERVICE_IMAGE_BUCKET, "services", file);
  } catch (error) {
    const message = error instanceof Error ? error.message : SERVICE_UPLOAD_ERROR_MESSAGE;

    throw new Error(`${SERVICE_UPLOAD_ERROR_MESSAGE} (${message})`);
  }
}

export async function replaceProductImage(file: File, oldPublicUrl: string | null | undefined): Promise<ImageReplacement> {
  return replaceImageInBucket(PRODUCT_IMAGE_BUCKET, "products", file, oldPublicUrl);
}

export async function replaceCategoryImage(file: File, oldPublicUrl: string | null | undefined): Promise<ImageReplacement> {
  return replaceImageInBucket(CATEGORY_IMAGE_BUCKET, "categories", file, oldPublicUrl);
}

export async function replaceHeroImage(file: File, oldPublicUrl: string | null | undefined): Promise<ImageReplacement> {
  return replaceImageInBucket(HERO_IMAGE_BUCKET, "hero", file, oldPublicUrl);
}

export async function replaceServiceImage(file: File, oldPublicUrl: string | null | undefined): Promise<ImageReplacement> {
  return replaceImageInBucket(SERVICE_IMAGE_BUCKET, "services", file, oldPublicUrl);
}

export async function uploadSiteAsset(file: File): Promise<string> {
  console.log("logo upload bucket:", SITE_ASSETS_BUCKET);

  try {
    const publicUrl = await uploadImageToBucket(SITE_ASSETS_BUCKET, "logos", file);
    const filePath = getStoragePathFromPublicUrl(publicUrl, SITE_ASSETS_BUCKET);

    console.log("logo upload path:", filePath);
    console.log("logo public url:", publicUrl);

    return publicUrl;
  } catch (error) {
    const message = error instanceof Error ? error.message : SITE_ASSET_UPLOAD_ERROR_MESSAGE;

    console.error("logo upload error:", message);
    throw new Error(`${SITE_ASSET_UPLOAD_ERROR_MESSAGE} (${message})`);
  }
}

export async function replaceSiteAsset(file: File, oldPublicUrl: string | null | undefined): Promise<ImageReplacement> {
  console.log("logo upload bucket:", SITE_ASSETS_BUCKET);

  const replacement = await replaceImageInBucket(SITE_ASSETS_BUCKET, "logos", file, oldPublicUrl);
  const filePath = getStoragePathFromPublicUrl(replacement.publicUrl, SITE_ASSETS_BUCKET);

  console.log("logo upload path:", filePath);
  console.log("logo public url:", replacement.publicUrl);

  return replacement;
}

export async function replaceAboutPageImage(
  file: File,
  oldPublicUrl: string | null | undefined
): Promise<ImageReplacement> {
  try {
    return await replaceImageInBucket(SITE_ASSETS_BUCKET, "about", file, oldPublicUrl);
  } catch (error) {
    const message = error instanceof Error ? error.message : ABOUT_PAGE_UPLOAD_ERROR_MESSAGE;

    throw new Error(`${ABOUT_PAGE_UPLOAD_ERROR_MESSAGE} (${message})`);
  }
}

export async function deleteAboutImageFromUrl(publicUrl: string | null | undefined): Promise<void> {
  await deleteImageFromPublicUrl(publicUrl, SITE_ASSETS_BUCKET);
}
