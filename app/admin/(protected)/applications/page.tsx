import Link from "next/link";
import {
  deleteApplicationAction,
  updateApplicationNotesAction,
  updateApplicationStatusAction,
} from "@/lib/application-actions";
import { getJobApplications } from "@/lib/applications";

export const instant = false;

type SearchParams = {
  q?: string;
  status?: string;
};

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const statusFilter = (params.status ?? "").trim();

  let applications: Awaited<ReturnType<typeof getJobApplications>> = [];
  let error = false;
  try {
    applications = await getJobApplications();
  } catch (e) {
    console.error(e);
    error = true;
  }

  const statuses = Array.from(
    new Set(applications.map((application) => application.status)),
  );

  const filtered = applications.filter((application) => {
    if (statusFilter && application.status !== statusFilter) return false;
    if (!query) return true;
    const haystack = [
      application.name,
      application.email ?? "",
      application.phone ?? "",
      application.roleTitle ?? "",
      application.notes ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-heading">
            Applications{" "}
            <em className="font-serif italic text-brand-600">
              ({filtered.length})
            </em>
          </h1>
          <p className="mt-2 text-sm text-ink-600">
            Job applications sent from the careers page.
          </p>
        </div>
        <Link
          href="/api/admin/applications/export"
          className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
        >
          Export CSV
        </Link>
      </div>

      <form method="get" className="flex flex-wrap gap-3">
        <input
          type="search"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Search name, email, phone, role..."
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
          <p className="text-base font-semibold text-heading">No applications found.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {filtered.map((application) => (
            <li key={application.id} className="rounded-2xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-semibold tracking-tight text-heading">
                    {application.name}{" "}
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-400">
                      {application.status}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-ink-600">
                    {application.phone || "—"} · {application.email || "—"}
                  </p>
                  {application.roleTitle ? (
                    <p className="mt-1 text-xs font-semibold text-brand-700">
                      Role: {application.roleTitle}
                    </p>
                  ) : null}
                  <p className="mt-1 text-xs text-ink-400">
                    Received {application.createdAt.toLocaleString()}
                  </p>

                  {application.cvUrl ? (
                    <a
                      href={application.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-brand-700 underline"
                    >
                      CV file
                    </a>
                  ) : null}
                  {application.cvText ? (
                    <details className="mt-2">
                      <summary className="cursor-pointer text-xs font-semibold text-brand-700">
                        CV text
                      </summary>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-600">
                        {application.cvText}
                      </p>
                    </details>
                  ) : null}

                  {application.coverLetterUrl ? (
                    <a
                      href={application.coverLetterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-brand-700 underline"
                    >
                      Cover letter file
                    </a>
                  ) : null}
                  {application.coverLetterText ? (
                    <details className="mt-2">
                      <summary className="cursor-pointer text-xs font-semibold text-brand-700">
                        Cover letter text
                      </summary>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-600">
                        {application.coverLetterText}
                      </p>
                    </details>
                  ) : null}

                  <form
                    action={updateApplicationNotesAction.bind(null, application.id)}
                    className="mt-4 space-y-2"
                  >
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-400">
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      defaultValue={application.notes ?? ""}
                      rows={3}
                      className="w-full rounded-2xl border border-line bg-card px-3 py-2 text-sm text-heading outline-none focus:border-brand-500"
                    />
                    <button
                      type="submit"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
                    >
                      Save notes
                    </button>
                  </form>
                </div>
                <div className="flex items-center gap-2">
                  {application.email ? (
                    <a
                      href={`mailto:${application.email}?subject=${encodeURIComponent(
                        "Your application at One Stop Garments",
                      )}&body=${encodeURIComponent(
                        `Hi ${application.name},\n\nThank you for applying${
                          application.roleTitle ? ` for ${application.roleTitle}` : ""
                        }. We received your application and will be in touch soon.\n\nBest regards,\nOne Stop Garments`,
                      )}`}
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
                    >
                      Reply
                    </a>
                  ) : null}
                  <form action={updateApplicationStatusAction.bind(null, application.id, "read")}>
                    <button
                      type="submit"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
                    >
                      Mark read
                    </button>
                  </form>
                  <form action={deleteApplicationAction.bind(null, application.id)}>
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