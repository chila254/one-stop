import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { getCareersPageData } from "@/lib/careers";

export const metadata: Metadata = {
  title: "Careers | One Stop Garments",
  description:
    "Join the One Stop Garments team in Nairobi — tailors, seamstresses, screen printers, machine operators and sales roles in a growing apparel workshop.",
  alternates: { canonical: "/careers" },
};

const reasons = [
  {
    title: "Real work, real skill",
    body: "You learn on live orders for offices, schools, hotels and campaigns across Kenya — not on practice pieces.",
  },
  {
    title: "One team under one roof",
    body: "Cutting, stitching, printing and packing all happen in the same workshop, so you see the finished product.",
  },
  {
    title: "Grow with the workshop",
    body: "We promote from within and train people who are ready to learn, whether you are starting out or have years on the machines.",
  },
];

const whatsappApply = `https://wa.me/${site.phones[0].replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hello One Stop Garments, I would like to apply for a job.",
)}`;

export default async function CareersPage() {
  const { content, roles } = await getCareersPageData();

  return (
    <>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-6 sm:pt-24">
          <div
            className={
              content.artworkUrl
                ? "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]"
                : ""
            }
          >
            <div>
              <p className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-400">
                <span className="h-px w-7 bg-accent-400" aria-hidden />
                Careers
              </p>
              <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.5vw,4.4rem)] font-light leading-[1.0] tracking-[-0.02em]">
                Make a career out of{" "}
                <em className="font-serif font-normal italic text-accent-400">
                  making things.
                </em>
              </h1>
              <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-relaxed text-ink-100/80">
                {content.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappApply}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
                >
                  Apply on WhatsApp
                </a>
                <a
                  href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                  className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/10"
                >
                  Call {site.phones[0]}
                </a>
              </div>
            </div>

            {content.artworkUrl ? (
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={content.artworkUrl}
                  alt={content.artworkAlt ?? "Life at One Stop Garments"}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            Open roles
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
            Where we need{" "}
            <em className="font-serif italic text-accent-500">hands.</em>
          </h2>

          {roles.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-line bg-card p-8 text-center sm:p-12">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent-600">
                Nothing open right now
              </p>
              <h3 className="mx-auto mt-4 max-w-2xl text-[clamp(1.5rem,3vw,2.2rem)] font-light leading-[1.1] tracking-tight text-heading">
                {content.emptyTitle}
              </h3>
              <p className="mx-auto mt-4 max-w-xl whitespace-pre-line text-sm leading-relaxed text-ink-600">
                {content.emptyMessage}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappApply}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
                >
                  Message us on WhatsApp
                </a>
                <a
                  href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                  className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
                >
                  Call {site.phones[0]}
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {roles.map((role) => (
                <article
                  key={role.id}
                  className="overflow-hidden rounded-2xl border border-line bg-card"
                >
                  {role.artworkUrl ? (
                    <div className="border-b border-line bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={role.artworkUrl}
                        alt={role.artworkAlt ?? role.title}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-heading">
                      {role.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-600">
                      {role.employmentType} · {role.location}
                    </p>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-600">
                      {role.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {roles.length > 0 ? (
            <p className="mt-8 text-sm leading-relaxed text-ink-600">
              Don&apos;t see your role? We still want to hear from you — send us
              a message about what you do.
            </p>
          ) : null}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
              Why work here
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
              Work that leaves the{" "}
              <em className="font-serif italic text-accent-500">workshop.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-600">
              Every day our team makes apparel that people wear to work, to
              school and on campaign trails across the country.
            </p>
          </div>

          <ul className="divide-y divide-line border-t border-line">
            {reasons.map((reason) => (
              <li key={reason.title} className="py-5">
                <h3 className="text-base font-bold text-heading">
                  {reason.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-600">
                  {reason.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-8 rounded-3xl border border-line bg-card p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                How to apply
              </p>
              <h2 className="mt-3 text-[clamp(1.7rem,3.4vw,2.5rem)] font-light leading-[1.1] tracking-tight text-heading">
                Send us a short{" "}
                <em className="font-serif italic text-accent-500">message.</em>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-600">
                Tell us the role you want, where you have worked before and
                what machines or skills you bring. You can also visit the
                workshop during working hours.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={whatsappApply}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-accent-500 px-6 py-3.5 text-center text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
              >
                Message us on WhatsApp
              </a>
              <a
                href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                className="block rounded-full border border-line px-6 py-3.5 text-center text-sm font-semibold text-heading transition-colors hover:border-brand-500"
              >
                Call {site.phones[0]}
              </a>
              <Link
                href="/#location"
                className="block text-center text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
              >
                Find the workshop on the map →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
