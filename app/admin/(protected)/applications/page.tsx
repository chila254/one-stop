import { deleteApplicationAction, updateApplicationStatusAction } from "@/lib/application-actions";
import { getJobApplications } from "@/lib/applications";

export const instant = false;

export default async function AdminApplicationsPage() {
  let applications: Awaited<ReturnType<typeof getJobApplications>> = [];
  let error = false;
  try {
    applications = await getJobApplications();
  } catch (e) {
    console.error(e);
    error = true;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-heading">
          Applications{" "}
          <em className="font-serif italic text-brand-600">
            ({applications.length})
          </em>
        </h1>
        <p className="mt-2 text-sm text-ink-600">
          Job applications sent from the careers page.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-line bg-card p-6 text-sm text-ink-600">
          The database could not be reached.
        </div>
      )}

      {applications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center">
          <p className="text-base font-semibold text-heading">No applications yet.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {applications.map((application) => (
            <li key={application.id} className="rounded-2xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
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
                </div>
                <div className="flex items-center gap-2">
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