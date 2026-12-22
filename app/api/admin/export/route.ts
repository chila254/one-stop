import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export async function GET() {
  await requireAdmin();

  const prisma = getPrisma();
  const [
    products,
    inquiries,
    applications,
    blogPosts,
    careerOpenings,
    careersContent,
    siteContent,
  ] = await Promise.all([
    prisma.product.findMany(),
    prisma.inquiry.findMany(),
    prisma.jobApplication.findMany(),
    prisma.blogPost.findMany(),
    prisma.careerOpening.findMany(),
    prisma.careersContent.findMany(),
    prisma.siteContent.findMany(),
  ]);

  const backup = {
    exportedAt: new Date().toISOString(),
    products,
    inquiries,
    applications,
    blogPosts,
    careerOpenings,
    careersContent,
    siteContent,
  };

  return new NextResponse(JSON.stringify(backup, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="site-backup.json"',
    },
  });
}