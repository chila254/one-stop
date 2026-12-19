import Link from "next/link";
import OpeningForm from "@/components/admin/opening-form";

export const instant = false;

export default function NewOpeningPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin"
        className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600 hover:text-heading"
      >
        ← Back to openings
      </Link>
      <h1 className="mt-3 text-3xl font-light tracking-tight text-heading">
        Add an{" "}
        <em className="font-serif italic text-brand-600">opening.</em>
      </h1>
      <p className="mt-2 text-sm text-ink-600">
        Published roles appear on the public careers page straight away.
      </p>
      <div className="mt-8 rounded-2xl border border-line bg-card p-6">
        <OpeningForm mode="create" />
      </div>
    </div>
  );
}
