"use server";

import { getPrisma } from "@/lib/prisma";

export type InquiryInput = {
  name?: string;
  email?: string;
  phone?: string;
  county?: string;
  deadline?: string;
  products?: Array<{ productId: string; name: string; quantity: number }>;
  notes?: string;
  artworkUrl?: string;
};

export async function submitInquiryAction(input: InquiryInput): Promise<{ ok: boolean }> {
  try {
    const prisma = getPrisma();
    await prisma.inquiry.create({
      data: {
        name: input.name?.trim() || null,
        email: input.email?.trim() || null,
        phone: input.phone?.trim() || null,
        county: input.county?.trim() || null,
        deadline:
          input.deadline && input.deadline !== ""
            ? new Date(`${input.deadline}T12:00:00`)
            : null,
        products: input.products ?? undefined,
        notes: input.notes?.trim() || null,
        artworkUrl: input.artworkUrl?.trim() || null,
        status: "new",
      },
    });
    return { ok: true };
  } catch (error) {
    console.error("Could not save inquiry:", error);
    return { ok: false };
  }
}

export async function updateInquiryStatusAction(id: string, status: string) {
  const prisma = getPrisma();
  await prisma.inquiry.update({ where: { id }, data: { status } });
}

export async function deleteInquiryAction(id: string) {
  const prisma = getPrisma();
  await prisma.inquiry.delete({ where: { id } });
}