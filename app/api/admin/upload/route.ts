import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { getAdminSession } from "@/lib/auth";

/*
  Lets a signed-in admin send a careers image to Vercel Blob.

  Only image files up to 8 MB under careers/ are allowed. The browser then
  keeps the returned public URL in the form.
*/

const ALLOWED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];
const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(request: Request): Promise<Response> {
  const session = await getAdminSession();
  if (!session) {
    return Response.json({ error: "Unauthorised." }, { status: 401 });
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const lower = pathname.toLowerCase();
        if (
          !lower.startsWith("careers/") ||
          !ALLOWED_EXTENSIONS.some((extension) => lower.endsWith(extension))
        ) {
          throw new Error("Use a PNG, JPG or WebP image.");
        }

        return {
          allowedContentTypes: ["image/png", "image/jpeg", "image/webp"],
          maximumSizeInBytes: MAX_BYTES,
          addRandomSuffix: true,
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
