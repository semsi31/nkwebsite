import { createClient } from "@/lib/supabase/server";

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

export async function deleteServerImageFromPublicUrl(
  publicUrl: string | null | undefined,
  bucketName: string
): Promise<void> {
  if (!publicUrl) {
    return;
  }

  const filePath = getStoragePathFromPublicUrl(publicUrl, bucketName);

  if (!filePath) {
    return;
  }

  const supabase = await createClient();
  const { error } = await supabase.storage.from(bucketName).remove([filePath]);

  if (error) {
    throw new Error(error.message);
  }
}
