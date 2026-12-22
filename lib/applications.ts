import "server-only";
import { getPrisma } from "@/lib/prisma";

export type JobApplicationView = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  roleTitle: string | null;
  cvUrl: string | null;
  cvText: string | null;
  coverLetterUrl: string | null;
  coverLetterText: string | null;
  status: string;
  createdAt: Date;
};

export async function getJobApplications(): Promise<JobApplicationView[]> {
  const prisma = getPrisma();
  const rows = await prisma.jobApplication.findMany({
    orderBy: { createdAt: "desc" },
  });
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    roleTitle: row.roleTitle,
    cvUrl: row.cvUrl,
    cvText: row.cvText,
    coverLetterUrl: row.coverLetterUrl,
    coverLetterText: row.coverLetterText,
    status: row.status,
    createdAt: row.createdAt,
  }));
}