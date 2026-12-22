import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { requireAdmin } from "@/lib/auth";

const ALLOWED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"];
const MAX_BYTES = 5 * 1024 * 1024;

const CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

export async function POST(request: Request): Promise<Response> {
  try {
    await requireAdmin();
  } catch {
    return Response.json({ error: "Admin login required." }, { status: 401 });
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const lower = pathname.toLowerCase();
        if (!lower.startsWith("admin/")) {
          throw new Error("Invalid upload path.");
        }
        const extension = ALLOWED_EXTENSIONS.find((ext) => lower.endsWith(ext));
        if (!extension) {
          throw new Error("Use a PNG, JPG, WebP, GIF or SVG image.");
        }

        return {
          allowedContentTypes: [CONTENT_TYPES[extension]],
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