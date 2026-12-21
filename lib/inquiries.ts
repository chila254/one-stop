import "server-only";
import { getPrisma } from "@/lib/prisma";

export type InquiryView = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  county: string | null;
  deadline: Date | null;
  products: unknown;
  notes: string | null;
  artworkUrl: string | null;
  status: string;
  createdAt: Date;
};

export async function getInquiries(): Promise<InquiryView[]> {
  const prisma = getPrisma();
  const rows = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    phone: r.phone,
    county: r.county,
    deadline: r.deadline,
    products: r.products,
    notes: r.notes,
    artworkUrl: r.artworkUrl,
    status: r.status,
    createdAt: r.createdAt,
  }));
}