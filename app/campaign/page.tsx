import type { Metadata } from "next";
import Link from "next/link";
import AddToQuoteButton from "@/components/add-to-quote-button";
import MediaVideo from "@/components/media-video";
import QuoteForm from "@/components/quote-form";
import { getProductById, type Product } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Political Campaign Apparel in Kenya | One Stop Garments",
  description:
    "Campaign caps, polyester T-shirts, lesos, bandanas, head wraps and light tote bags — made in Nairobi and delivered countrywide.",
  alternates: { canonical: "/campaign" },
};

/* The fabric items that matter in a campaign kit, in the order a campaign
   buys them. `getProductById` returns `Product | undefined`, so the type
   guard below drops any id that no longer exists instead of a blank row. */
const campaignIds = [
  "polyester-caps",
  "polyester-tshirts",
  "lessos",
  "bandanas",
  "head-wraps",
  "tote-bags",
];

const campaignProducts = campaignIds
  .map((id) => getProductById(id))
  .filter((product): product is Product => product !== undefined);

const reasons = [
  {
    title: "Volume without excuses",
    description:
      "Small run or county-wide order — the same print quality on the last piece as the first.",
  },
  {
    title: "One quote for the whole kit",
    description:
      "Tell us the kit and the quantity. We reply with one written quote for the whole county instead of five quotes from five vendors.",
  },
  {
    title: "One timetable",
    description:
      "Caps, T-shirts, lesos, bandanas, head wraps and tote bags leave the same workshop, so nothing waits on a separate supplier.",
  },
  {
    title: "Delivered to the ground",
    description:
      "Collect at Kilome Road or have the consignment delivered to your county team, packed by size and colour.",
  },
];

const timeline = [
  {
    title: "Week 1 — Brief and artwork",
    description:
      "We agree the kit, confirm quantities and place your emblem on a proof. Sizes and colours are locked here.",
  },
  {
    title: "Week 1–2 — Print",
    description:
      "Caps, T-shirts, lesos, bandanas and head wraps go into production in batches, so early deliveries can start while the rest is printing.",
  },
  {
    title: "Week 2–3 — Finish and pack",
    description:
      "Every piece is trimmed, counted and packed by item and colour, labelled for the county team.",
  },
  {
    title: "On the date — Delivery",
    description:
      "Counted, checked against the approved sample and handed over or delivered.",
  },
];

export default function CampaignPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 -z-10">
          <MediaVideo
            src="/video/campaign.mp4"
            poster="/images/campaign-rally.jpg"
            alt="A crowd in printed teal campaign T-shirts with an invented orange sun emblem, holding blank placards at golden hour"
            priority
            sizes="100vw"
            className="size-full"
          />
          <div className="absolute inset-0 bg-brand-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/60 via-transparent to-transparent" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-28 sm:px-6">
          <p className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-400">
            <span className="h-px w-7 bg-accent-400" aria-hidden />
            Campaign season
          </p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5.4rem)] font-light leading-[0.98] tracking-[-0.02em]">
            Your partner for a{" "}
            <em className="font-serif font-normal italic text-accent-400">winning campaign.</em>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-100/80">
            Caps, polyester T-shirts, lesos, bandanas, head wraps and light tote
            bags — made and printed in Nairobi, delivered to every county.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#campaign-quote"
              className="rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
            >
              Build a campaign quote
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/10"
            >
              Browse the catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Why ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <h2 className="max-w-2xl text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
            Campaigns run on deadlines.{" "}
            <em className="font-serif italic text-accent-500">Ours hold.</em>
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <div key={reason.title} className="border-t-2 border-accent-500 pt-5">
                <p className="text-xs font-semibold text-ink-400">0{index + 1}</p>
                <h3 className="mt-2 text-base font-bold text-heading">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Campaign kit ---------- */}
      <section id="kit" className="scroll-mt-24 bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                Campaign kit
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-light tracking-tight text-heading">
                What goes into a <em className="font-serif italic text-accent-500">kit.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-600">
              Add the lines you need to your quote basket, or send us the kit
              list and quantity — we reply with a written quote for the whole
              order.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Campaign apparel lines, with add-to-quote and detail links
              </caption>
              <thead className="bg-surface text-xs uppercase tracking-[0.14em] text-ink-400">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Item</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Notes</th>
                  <th scope="col" className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {campaignProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-surface/60">
                    <th scope="row" className="px-5 py-4 font-semibold text-heading">
                      {product.name}
                    </th>
                    <td className="px-5 py-4 text-ink-600">{product.summary}</td>
                    <td className="px-5 py-4 text-right">
                      <span className="inline-flex items-center gap-3">
                        <AddToQuoteButton product={product} />
                        <Link
                          href={`/products/${product.id}`}
                          className="font-semibold text-accent-600 hover:text-heading"
                        >
                          Details →
                        </Link>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Campaign profile PDF */}
          <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                Campaign profile
              </p>
              <h3 className="mt-2 text-[clamp(1.4rem,2.6vw,2rem)] font-light tracking-tight text-heading">
                The full brochure, in <em className="font-serif italic text-accent-500">one PDF.</em>
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600">
                Caps, T-shirts, reflectors, bandanas, lesos, jerseys and our
                contact details — download the profile to share with your
                committee.
              </p>
            </div>
            <a
              href={site.campaignProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-brand-900 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Download PDF →
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Timeline ---------- */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
              Timeline
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
              From brief to <em className="font-serif italic text-accent-500">ground.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-600">
              A typical county-wide order runs three weeks from artwork approval.
              Tell us the date you need it and we will plan backwards from it.
            </p>
          </div>

          <ol className="divide-y divide-line border-t border-line">
            {timeline.map((step, index) => (
              <li key={step.title} className="flex gap-5 py-5">
                <span className="w-8 shrink-0 font-serif text-xl italic text-accent-500">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold text-heading">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Talk to us + quote ---------- */}
      <section id="campaign-quote" className="scroll-mt-24 bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
              Take the plan to your{" "}
              <em className="font-serif italic text-accent-500">committee.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              Tell us the items, quantities, colours and the date you need them.
              We reply with a written quote and a production timeline.
            </p>

            <a
              href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
              className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-brand-500"
            >
              <span>
                <span className="block text-sm font-semibold text-heading">
                  Talk to the campaign team
                </span>
                <span className="block text-xs text-ink-400">
                  Call or WhatsApp
                </span>
              </span>
              <span className="text-sm font-semibold text-accent-600">
                {site.phones[0]}
              </span>
            </a>

            <p className="mt-6 text-xs leading-relaxed text-ink-400">
              Prefer to walk in? Visit us at Kilome Road on any working day,{" "}
              {site.hours.toLowerCase()}.
            </p>
          </div>

          <QuoteForm />
        </div>
      </section>
    </>
  );
}
