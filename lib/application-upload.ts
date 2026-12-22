import { upload } from "@vercel/blob/client";

export const APPLICATION_MAX_BYTES = 10 * 1024 * 1024;

export async function uploadApplicationFile(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  try {
    const blob = await upload(`applications/${Date.now()}-${safeName}`, file, {
      access: "public",
      handleUploadUrl: "/api/apply-upload",
      multipart: file.size > 4 * 1024 * 1024,
      onUploadProgress: ({ percentage }) => {
        onProgress?.(Math.round(percentage));
      },
    });
    return blob.url;
  } catch (error) {
    console.warn("Application file upload failed:", error);
    throw new Error(
      "The upload failed. Try again, or paste the text instead.",
    );
  }
}