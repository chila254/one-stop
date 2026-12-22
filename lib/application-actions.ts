"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { notifyAdminOfApplication } from "@/lib/application-email";

export type ApplicationActionState =
  | {
      error?: string;
      fieldErrors?: Record<string, string>;
      success?: string;
    }
  | undefined;

const LIMITS = {
  name: 120,
  email: 160,
  phone: 60,
  roleTitle: 160,
  url: 600,
  text: 10000,
};

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function checkUrl(value: string): boolean {
  if (value === "") return true;
  if (value.length > LIMITS.url) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export async function submitJobApplicationAction(
  _prev: ApplicationActionState,
  formData: FormData,
): Promise<ApplicationActionState> {
  const name = text(formData, "name");
  const email = text(formData, "email");
  const phone = text(formData, "phone");
  const roleTitle = text(formData, "roleTitle");
  const openingId = text(formData, "openingId");
  const cvUrl = text(formData, "cvUrl");
  const cvText = text(formData, "cvText");
  const coverLetterUrl = text(formData, "coverLetterUrl");
  const coverLetterText = text(formData, "coverLetterText");

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Add your name.";
  else if (name.length > LIMITS.name) fieldErrors.name = "Name is too long.";
  if (email && (email.length > LIMITS.email || !email.includes("@")))
    fieldErrors.email = "Enter a valid email address.";
  if (phone.length > LIMITS.phone) fieldErrors.phone = "Phone is too long.";
  if (roleTitle.length > LIMITS.roleTitle)
    fieldErrors.roleTitle = "Role is too long.";
  if (openingId.length > LIMITS.url)
    fieldErrors.roleTitle = "Role is invalid.";
  if (!checkUrl(cvUrl)) fieldErrors.cvUrl = "Use a valid file link.";
  if (!checkUrl(coverLetterUrl))
    fieldErrors.coverLetterUrl = "Use a valid file link.";
  if (cvText.length > LIMITS.text) fieldErrors.cvText = "Text is too long.";
  if (coverLetterText.length > LIMITS.text)
    fieldErrors.coverLetterText = "Text is too long.";
  if (!cvUrl && !cvText)
    fieldErrors.cvText = "Add a CV file or write your CV.";

  if (Object.keys(fieldErrors).length > 0) {
    return { error: "Check the fields marked below.", fieldErrors };
  }

  try {
    const prisma = getPrisma();
    await prisma.jobApplication.create({
      data: {
        name,
        email: email || null,
        phone: phone || null,
        roleTitle: roleTitle || null,
        openingId: openingId || null,
        cvUrl: cvUrl || null,
        cvText: cvText || null,
        coverLetterUrl: coverLetterUrl || null,
        coverLetterText: coverLetterText || null,
        status: "new",
      },
    });

    await notifyAdminOfApplication({
      name,
      email: email || null,
      phone: phone || null,
      roleTitle: roleTitle || null,
      cvUrl: cvUrl || null,
      cvText: cvText || null,
      coverLetterUrl: coverLetterUrl || null,
      coverLetterText: coverLetterText || null,
    });
  } catch (error) {
    console.error("Could not save job application:", error);
    return { error: "Could not send your application. Try again later." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/applications");
  return { success: "Your application was sent. We will be in touch." };
}

export async function updateApplicationStatusAction(id: string, status: string) {
  await requireAdmin();
  const prisma = getPrisma();
  await prisma.jobApplication.update({ where: { id }, data: { status } });
  revalidatePath("/admin");
  revalidatePath("/admin/applications");
}

export async function updateApplicationNotesAction(
  id: string,
  formData: FormData,
) {
  await requireAdmin();
  const notes = String(formData.get("notes") ?? "").trim();
  const prisma = getPrisma();
  await prisma.jobApplication.update({
    where: { id },
    data: { notes: notes || null },
  });
  revalidatePath("/admin");
  revalidatePath("/admin/applications");
}

export async function deleteApplicationAction(id: string) {
  await requireAdmin();
  const prisma = getPrisma();
  await prisma.jobApplication.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/admin/applications");
}