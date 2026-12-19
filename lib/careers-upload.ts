import { upload } from "@vercel/blob/client";

/** Sends one careers image to Vercel Blob and returns its public link. */
export async function uploadCareerArtwork(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  try {
    const blob = await upload(`careers/${Date.now()}-${safeName}`, file, {
      access: "public",
      handleUploadUrl: "/api/admin/upload",
      multipart: false,
      onUploadProgress: ({ percentage }) => {
        onProgress?.(Math.round(percentage));
      },
    });
    return blob.url;
  } catch (error) {
    console.warn("Careers artwork upload failed:", error);
    throw new Error(
      "The upload failed. Check that the Blob store is connected, or paste an image link instead.",
    );
  }
}
