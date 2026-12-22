import { upload } from "@vercel/blob/client";

export const ADMIN_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

export async function uploadAdminImage(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  try {
    const blob = await upload(`admin/${Date.now()}-${safeName}`, file, {
      access: "public",
      handleUploadUrl: "/api/admin/upload",
      multipart: file.size > 4 * 1024 * 1024,
      onUploadProgress: ({ percentage }) => {
        onProgress?.(Math.round(percentage));
      },
    });
    return blob.url;
  } catch (error) {
    console.warn("Admin image upload failed:", error);
    throw new Error("The image upload failed. Try again.");
  }
}