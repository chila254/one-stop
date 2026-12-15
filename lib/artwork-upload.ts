/*
  Artwork upload.

  The site has no database and keeps no files itself. A chosen file goes from
  the browser straight to Vercel Blob, a file store, and comes back as a link.
  That link goes into the WhatsApp message, because WhatsApp cannot carry a
  file from a website.

  The browser never holds a secret: it asks our own route (/api/artwork-upload)
  for a short-lived permission token. The route checks the file type and size
  first. Without a Blob store connected, the route refuses and the form falls
  back to "attach it in the chat".
*/

import { upload } from "@vercel/blob/client";

/** Keep in step with the limit in app/api/artwork-upload/route.ts. */
export const ARTWORK_MAX_BYTES = 25 * 1024 * 1024;

type UploadOptions = {
  /** Called as the file travels, with a whole number from 0 to 100. */
  onProgress?: (percent: number) => void;
};

/** Sends one file to Vercel Blob and returns its public link. */
export async function uploadArtwork(
  file: File,
  options: UploadOptions = {},
): Promise<string> {
  try {
    const blob = await upload(`artwork/${Date.now()}-${file.name}`, file, {
      access: "public",
      handleUploadUrl: "/api/artwork-upload",
      /* Big print files go up in parts, so a dropped connection only costs
         one part instead of the whole file. */
      multipart: file.size > 4 * 1024 * 1024,
      onUploadProgress: ({ percentage }) => {
        options.onProgress?.(Math.round(percentage));
      },
    });
    return blob.url;
  } catch (uploadError) {
    console.warn("Artwork upload failed:", uploadError);
    throw new Error(
      "The upload did not finish. Try again, or attach the file in the chat instead.",
    );
  }
}
