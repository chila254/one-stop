import {
  deleteInquiryAction,
  updateInquiryStatusAction,
} from "@/lib/inquiry-actions";
import { getInquiries } from "@/lib/inquiries";

export const instant = false;

type SearchParams = {
  q?: string;
  status?: string;
};

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const statusFilter = (params.status ?? "").trim();

  let inquiries: Awaited<ReturnType<typeof getInquiries>> = [];
  let error = false;
  try {
    inquiries = await getInquiries();
  } catch (e) {
    console.error(e);
    error = true;
  }

  const statuses = Array.from(
    new Set(inquiries.map((inquiry) => inquiry.status)),
  );

  const filtered = inquiries.filter((inquiry) => {
    if (statusFilter && inquiry.status !== statusFilter) return false;
    if (!query) return true;
    const haystack = [
      inquiry.name ?? "",
      inquiry.email ?? "",
      inquiry.phone ?? "",
      inquiry.county ?? "",
      inquiry.notes ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-heading">
          Inquiries{" "}
          <em className="font-serif italic text-brand-600">
            ({filtered.length})
          </em>
        </h1>
        <p className="mt-2 text-sm text-ink-600">
          Quote requests sent from the website.
        </p>
      </div>

      <form method="get" className="flex flex-wrap gap-3">
        <input
          type="search"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Search name, email, phone, county..."
          className="min-w-[220px] flex-1 rounded-full border border-line bg-card px-4 py-2 text-sm text-heading outline-none focus:border-brand-500"
        />
        <select
          name="status"
          defaultValue={statusFilter}
          className="rounded-full border border-line bg-card px-4 py-2 text-sm text-heading outline-none focus:border-brand-500"
        >
          <option value="">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Filter
        </button>
      </form>

      {error && (
        <div className="rounded-2xl border border-line bg-card p-6 text-sm text-ink-600">
          The database could not be reached.
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center">
          <p className="text-base font-semibold text-heading">No inquiries found.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {filtered.map((inquiry) => (
            <li key={inquiry.id} className="rounded-2xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-lg font-semibold tracking-tight text-heading">
                    {inquiry.name || "Unnamed"}{" "}
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-400">
                      {inquiry.status}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-ink-600">
                    {inquiry.phone || "—"} · {inquiry.email || "—"} ·{" "}
                    {inquiry.county || "—"}
                  </p>
                  {inquiry.deadline && (
                    <p className="mt-1 text-xs text-ink-400">
                      Needed by {inquiry.deadline.toLocaleDateString()}
                    </p>
                  )}
                  {inquiry.notes && (
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {inquiry.notes}
                    </p>
                  )}
                  {inquiry.artworkUrl && (
                    <a
                      href={inquiry.artworkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-brand-700 underline"
                    >
                      Artwork link
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {inquiry.email ? (
                    <a
                      href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                        "Your quote request at One Stop Garments",
                      )}&body=${encodeURIComponent(
                        `Hi ${inquiry.name || "there"},\n\nThank you for your quote request. We will review it and get back to you soon.\n\nBest regards,\nOne Stop Garments`,
                      )}`}
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
                    >
                      Reply
                    </a>
                  ) : null}
                  <form action={updateInquiryStatusAction.bind(null, inquiry.id, "read")}>
                    <button
                      type="submit"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
                    >
                      Mark read
                    </button>
                  </form>
                  <form action={deleteInquiryAction.bind(null, inquiry.id)}>
                    <button
                      type="submit"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-red-600 transition-colors hover:border-red-400"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}