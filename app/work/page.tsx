import type { Metadata } from "next";
import Link from "next/link";
import WorkGallery from "@/components/work-gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Work | One Stop Garments",
  description:
    "Campaign merchandise, corporate kits, event branding, vehicle wraps and pole banners printed and delivered from our Nairobi workshop.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Our Work — One Stop Garments",
    description:
      "What a finished run looks like: campaign merchandise, corporate kits, events, vehicle wraps and pole banners.",
    images: [{ url: "/work/campaign-crowd.webp" }],
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-500">
            Selected work
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.02] tracking-tight">
            What it looks like{" "}
            <em className="font-serif italic text-accent-500">in the field.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-100/80">
            Campaigns, branch uniforms, activations and signage — the same
            workshop, the same proof before printing. Photography is
            representative; ask us for the job files behind any project.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
            >
              Start a similar job
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition-colors hover:border-white/60 hover:bg-white/5"
            >
              See the catalogue
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <WorkGallery />
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
          <div>
            <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-light tracking-tight text-heading">
              Want your team in this list?
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-600">
              Send the quantity, the artwork and the date you need it. We reply
              with cost and a production timeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Request a quote
            </Link>
            <a
              href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
            >
              Call {site.phones[0]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
