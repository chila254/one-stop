"use server";

import { revalidatePath } from "next/cache";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { SITE_CONTENT_CACHE_TAG } from "@/lib/site-content";

export async function saveSiteContentAction(formData: FormData) {
  await requireAdmin();
  const siteName = String(formData.get("siteName") ?? "").trim();
  const tagline = String(formData.get("tagline") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const addressLines = String(formData.get("addressLines") ?? "").trim();
  const hours = String(formData.get("hours") ?? "").trim();
  const heroHeadline = String(formData.get("heroHeadline") ?? "").trim();
  const heroSubheadline = String(formData.get("heroSubheadline") ?? "").trim();

  if (!siteName || !tagline || !phone || !addressLines || !hours || !heroHeadline || !heroSubheadline) {
    throw new Error("All fields are required.");
  }

  const prisma = getPrisma();
  await prisma.siteContent.upsert({
    where: { id: 1 },
    update: {
      siteName,
      tagline,
      phone,
      addressLines,
      hours,
      heroHeadline,
      heroSubheadline,
    },
    create: {
      id: 1,
      siteName,
      tagline,
      phone,
      addressLines,
      hours,
      heroHeadline,
      heroSubheadline,
    },
  });

  updateTag(SITE_CONTENT_CACHE_TAG);
  revalidatePath("/admin");
  revalidatePath("/admin/settings");
  revalidatePath("/");
  redirect("/admin/settings");
}