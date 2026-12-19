"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, signOutAdmin } from "@/lib/auth";
import { CAREERS_CACHE_TAG } from "@/lib/careers";
import { getPrisma } from "@/lib/prisma";

export type ActionState =
  | {
      error?: string;
      fieldErrors?: Record<string, string>;
      success?: string;
    }
  | undefined;

const LIMITS = {
  title: 120,
  employmentType: 80,
  location: 120,
  description: 3000,
  intro: 800,
  emptyTitle: 160,
  emptyMessage: 800,
  artworkAlt: 160,
  artworkUrl: 600,
};

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Artwork must be empty, a local path, or an http(s) link. */
function checkArtworkUrl(value: string): boolean {
  if (value === "") return true;
  if (value.length > LIMITS.artworkUrl) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function refreshCareers() {
  // Expire the public /careers cache and refresh the admin list.
  updateTag(CAREERS_CACHE_TAG);
  revalidatePath("/admin");
}

function readOpening(formData: FormData): {
  values: {
    title: string;
    employmentType: string;
    location: string;
    description: string;
    artworkUrl: string | null;
    artworkAlt: string | null;
    sortOrder: number;
    published: boolean;
  };
  fieldErrors: Record<string, string>;
} {
  const title = text(formData, "title");
  const employmentType = text(formData, "employmentType") || "Full-time";
  const location = text(formData, "location") || "Nairobi workshop";
  const description = text(formData, "description");
  const artworkUrl = text(formData, "artworkUrl");
  const artworkAlt = text(formData, "artworkAlt");
  const sortOrderRaw = text(formData, "sortOrder");
  const sortOrder = Number.parseInt(sortOrderRaw || "0", 10);
  const published = formData.get("published") === "on";

  const fieldErrors: Record<string, string> = {};
  if (!title) fieldErrors.title = "Add a job title.";
  else if (title.length > LIMITS.title) fieldErrors.title = "Title is too long.";
  if (employmentType.length > LIMITS.employmentType)
    fieldErrors.employmentType = "Type is too long.";
  if (location.length > LIMITS.location)
    fieldErrors.location = "Location is too long.";
  if (!description) fieldErrors.description = "Add a short description.";
  else if (description.length > LIMITS.description)
    fieldErrors.description = "Description is too long.";
  if (!checkArtworkUrl(artworkUrl))
    fieldErrors.artworkUrl = "Use an https link or a path that starts with /.";
  if (artworkAlt.length > LIMITS.artworkAlt)
    fieldErrors.artworkAlt = "Alt text is too long.";
  if (Number.isNaN(sortOrder)) fieldErrors.sortOrder = "Use a whole number.";

  return {
    values: {
      title,
      employmentType,
      location,
      description,
      artworkUrl: artworkUrl || null,
      artworkAlt: artworkAlt || null,
      sortOrder: Number.isNaN(sortOrder) ? 0 : sortOrder,
      published,
    },
    fieldErrors,
  };
}

export async function saveCareersContentAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const intro = text(formData, "intro");
  const emptyTitle = text(formData, "emptyTitle");
  const emptyMessage = text(formData, "emptyMessage");
  const artworkUrl = text(formData, "artworkUrl");
  const artworkAlt = text(formData, "artworkAlt");

  const fieldErrors: Record<string, string> = {};
  if (!intro) fieldErrors.intro = "Add a short introduction.";
  else if (intro.length > LIMITS.intro) fieldErrors.intro = "Introduction is too long.";
  if (!emptyTitle) fieldErrors.emptyTitle = "Add a title for when there are no roles.";
  else if (emptyTitle.length > LIMITS.emptyTitle)
    fieldErrors.emptyTitle = "Title is too long.";
  if (!emptyMessage)
    fieldErrors.emptyMessage = "Add a message for when there are no roles.";
  else if (emptyMessage.length > LIMITS.emptyMessage)
    fieldErrors.emptyMessage = "Message is too long.";
  if (!checkArtworkUrl(artworkUrl))
    fieldErrors.artworkUrl = "Use an https link or a path that starts with /.";
  if (artworkAlt.length > LIMITS.artworkAlt)
    fieldErrors.artworkAlt = "Alt text is too long.";

  if (Object.keys(fieldErrors).length > 0) {
    return { error: "Check the fields marked below.", fieldErrors };
  }

  try {
    const data = {
      intro,
      emptyTitle,
      emptyMessage,
      artworkUrl: artworkUrl || null,
      artworkAlt: artworkAlt || null,
    };
    const prisma = getPrisma();
    await prisma.careersContent.upsert({
      where: { id: 1 },
      update: data,
      create: { id: 1, ...data },
    });
    refreshCareers();
    return { success: "Page content saved." };
  } catch (error) {
    console.error("Could not save careers content:", error);
    return { error: "Could not save. Check the database connection and try again." };
  }
}

export async function createOpeningAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const { values, fieldErrors } = readOpening(formData);

  if (Object.keys(fieldErrors).length > 0) {
    return { error: "Check the fields marked below.", fieldErrors };
  }

  try {
    await getPrisma().careerOpening.create({ data: values });
  } catch (error) {
    console.error("Could not create career opening:", error);
    return { error: "Could not save. Check the database connection and try again." };
  }

  refreshCareers();
  redirect("/admin");
}

export async function updateOpeningAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const id = text(formData, "id");
  if (!id) {
    return { error: "That role could not be found." };
  }

  const { values, fieldErrors } = readOpening(formData);
  if (Object.keys(fieldErrors).length > 0) {
    return { error: "Check the fields marked below.", fieldErrors };
  }

  try {
    await getPrisma().careerOpening.update({ where: { id }, data: values });
  } catch (error) {
    console.error("Could not update career opening:", error);
    return { error: "Could not save. Check the database connection and try again." };
  }

  refreshCareers();
  redirect("/admin");
}

export async function deleteOpeningAction(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id");
  if (id) {
    try {
      await getPrisma().careerOpening.delete({ where: { id } });
      refreshCareers();
    } catch (error) {
      console.error("Could not delete career opening:", error);
    }
  }
  redirect("/admin");
}

export async function logoutAction() {
  await signOutAdmin();
  redirect("/admin/login");
}
