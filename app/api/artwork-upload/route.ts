import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

/*
  Gives the browser a short-lived token so it can upload artwork to Vercel Blob.

  This route is the only gatekeeper: it decides which file types and sizes are
  welcome, and nothing else. The token it hands out allows one upload of one
  file, to one path, and then expires. Vercel sets BLOB_READ_WRITE_TOKEN for us
  when a Blob store is connected to the project.
*/

const ALLOWED_EXTENSIONS = [
  ".pdf",
  ".ai",
  ".eps",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".zip",
];

/** Keep in step with ARTWORK_MAX_BYTES in lib/artwork-upload.ts. */
const MAX_BYTES = 25 * 1024 * 1024;

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const lower = pathname.toLowerCase();
        if (!ALLOWED_EXTENSIONS.some((extension) => lower.endsWith(extension))) {
          throw new Error("That file type is not accepted.");
        }

        return {
          maximumSizeInBytes: MAX_BYTES,
          addRandomSuffix: true,
          /* No need for a callback after the upload: the browser already has
             the link, and the shop reads the message on WhatsApp. */
        };
      },
      onUploadCompleted: async () => {},
    });

    return Response.json(result);
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "The upload could not start.",
      },
      { status: 400 },
    );
  }
}
