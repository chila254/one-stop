import Link from "next/link";
import CareersContentForm from "@/components/admin/careers-content-form";
import DeleteOpeningButton from "@/components/admin/delete-opening-button";
import { defaultCareersContent, getAdminCareersData } from "@/lib/careers";

export const instant = false;

export default async function AdminCareersPage() {
  let data;
  try {
    data = await getAdminCareersData();
  } catch (error) {
    console.error("Could not load admin careers data:", error);
    return (
      <div className="rounded-2xl border border-line bg-card p-6">
        <h1 className="text-2xl font-light tracking-tight text-heading">
          Careers admin
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-600">
          The database could not be reached. Check that{" "}
          <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
            DATABASE_URL
          </code>{" "}
          is set and that the migrations have been applied.
        </p>
        <div className="mt-6">
          <CareersContentForm content={defaultCareersContent} />
        </div>
      </div>
    );
  }

  const { content, roles } = data;

  return (
    <div className="space-y-12">
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-light tracking-tight text-heading">
              Open roles{" "}
              <em className="font-serif italic text-brand-600">
                ({roles.length})
              </em>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-ink-600">
              These are the roles on the public careers page. Unpublished roles
              stay here but are hidden from visitors.
            </p>
          </div>
          <Link
            href="/admin/roles/new"
            className="rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
          >
            Add opening
          </Link>
        </div>

        {roles.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-line bg-card p-8 text-center">
            <p className="text-base font-semibold text-heading">
              No roles yet.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-600">
              The public page will show your no-openings message until you
              publish a role. Add one with the button above.
            </p>
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            {roles.map((role) => (
              <li
                key={role.id}
                className="rounded-2xl border border-line bg-card p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex min-w-0 flex-1 gap-4">
                    {role.artworkUrl ? (
                      <div className="hidden h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-line bg-surface sm:block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={role.artworkUrl}
                          alt={role.artworkAlt ?? ""}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-semibold tracking-tight text-heading">
                          {role.title}
                        </h2>
                        <span
                          className={
                            role.published
                              ? "rounded-full bg-leaf-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-leaf-900"
                              : "rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-600"
                          }
                        >
                          {role.published ? "Published" : "Hidden"}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-600">
                        {role.employmentType} · {role.location} · order{" "}
                        {role.sortOrder}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">
                        {role.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/roles/${role.id}`}
                      className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
                    >
                      Edit
                    </Link>
                    <DeleteOpeningButton id={role.id} title={role.title} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-line bg-card p-6">
        <h2 className="text-2xl font-light tracking-tight text-heading">
          Page text and{" "}
          <em className="font-serif italic text-brand-600">artwork.</em>
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600">
          This text appears at the top of the careers page. The no-openings
          title and message appear when no role is published.
        </p>
        <div className="mt-6">
          <CareersContentForm content={content} />
        </div>
      </section>
    </div>
  );
}