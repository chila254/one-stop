import Link from "next/link";
import { notFound } from "next/navigation";
import OpeningForm from "@/components/admin/opening-form";
import { getPrisma } from "@/lib/prisma";

export const instant = false;

export default async function EditOpeningPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let opening;
  try {
    opening = await getPrisma().careerOpening.findUnique({ where: { id } });
  } catch (error) {
    console.error("Could not load career opening:", error);
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-card p-6">
        <h1 className="text-2xl font-light tracking-tight text-heading">
          Could not load this role
        </h1>
        <p className="mt-2 text-sm text-ink-600">
          Check the database connection and try again.
        </p>
        <Link
          href="/admin"
          className="mt-5 inline-block text-sm font-semibold text-brand-700 underline underline-offset-4"
        >
          ← Back to admin
        </Link>
      </div>
    );
  }

  if (!opening) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin"
        className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600 hover:text-heading"
      >
        ← Back to openings
      </Link>
      <h1 className="mt-3 text-3xl font-light tracking-tight text-heading">
        Edit{" "}
        <em className="font-serif italic text-brand-600">opening.</em>
      </h1>
      <p className="mt-2 text-sm text-ink-600">{opening.title}</p>
      <div className="mt-8 rounded-2xl border border-line bg-card p-6">
        <OpeningForm
          mode="edit"
          opening={{
            id: opening.id,
            title: opening.title,
            employmentType: opening.employmentType,
            location: opening.location,
            description: opening.description,
            artworkUrl: opening.artworkUrl,
            artworkAlt: opening.artworkAlt,
            sortOrder: opening.sortOrder,
            published: opening.published,
          }}
        />
      </div>
    </div>
  );
}
