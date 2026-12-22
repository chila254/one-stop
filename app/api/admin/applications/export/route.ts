import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getJobApplications } from "@/lib/applications";

export async function GET() {
  await requireAdmin();

  const applications = await getJobApplications();

  const header = [
    "id",
    "name",
    "email",
    "phone",
    "role",
    "status",
    "received",
    "cvUrl",
    "cvText",
    "coverLetterUrl",
    "coverLetterText",
    "notes",
  ];

  const rows = applications.map((application) => [
    application.id,
    application.name,
    application.email ?? "",
    application.phone ?? "",
    application.roleTitle ?? "",
    application.status,
    application.createdAt.toISOString(),
    application.cvUrl ?? "",
    application.cvText ?? "",
    application.coverLetterUrl ?? "",
    application.coverLetterText ?? "",
    application.notes ?? "",
  ]);

  const csv = [header, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="applications.csv"',
    },
  });
}