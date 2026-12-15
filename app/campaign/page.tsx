import type { Metadata } from "next";
import Link from "next/link";
import AddToQuoteButton from "@/components/add-to-quote-button";
import MediaVideo from "@/components/media-video";
import QuoteForm from "@/components/quote-form";
import { formatPrice, getProductById, type Product } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Political Campaign Branding in Kenya | One Stop Garments",
  description:
    "Campaign caps, t-shirts, lessos, reflectors, parasols, vehicle branding and street poles — with unit prices from 1,000 pieces and delivery countrywide.",
  alternates: { canonical: "/campaign" },
};

/* The lines that matter in a campaign kit, in the order a campaign buys them.
   `getProductById` returns `Product | undefined`, so the type guard below
   drops any id that no longer exists instead of rendering a blank row. */
const campaignIds = [
  "caps",
  "sun-visors",
  "bucket-hats",
  "t-shirts",
  "reflector-jackets",
  "half-jackets",
  "aprons",
  "lessos",
  "wristbands",
  "keyholders",
  "tote-bags",
  "parasols",
  "umbrellas",
  "vehicle-branding",
  "street-poles",
];

const campaignProducts = campaignIds
  .map((id) => getProductById(id))
  .filter((product): product is Product => product !== undefined);

const reasons = [
  {
    title: "Volume without excuses",
    description:
      "Minimum runs start at 1,000 pieces and go up from there — the same printed quality on the thousandth piece as the first.",
  },
  {
    title: "Prices you can plan around",
    description:
      "Every line on this page has a rate. Budget for the whole county with one quote instead of five quotes from five vendors.",
  },
  {
    title: "One timetable",
    description:
      "Apparel, banners, vehicles and poles leave the same workshop, so nothing waits on a separate supplier.",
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
      "We agree the kit, confirm quantities and place your logo on a proof. Sizes and colours are locked here.",
  },
  {
    title: "Week 1–2 — Print",
    description:
      "Caps, shirts and lessos go into production in batches, so early deliveries can start while the rest is printing.",
  },
  {
    title: "Week 2–3 — Vehicles and poles",
    description:
      "Wraps are applied in-house and pole banners go up on the junctions you selected.",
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
      <section className="relative isolate flex min-h-[70svh] flex-col justify-end overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 -z-10">
          <MediaVideo
            src="/video/campaign.mp4"
            poster="/images/campaign-rally.jpg"
            alt="A crowd in printed teal campaign t-shirts with an invented orange sun emblem, holding blank placards at golden hour"
            priority
            sizes="100vw"
            className="size-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/75 to-brand-950/25" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-400">
            Campaign season
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,6vw,4.6rem)] font-light leading-[0.99] tracking-tight">
            Your partner for a{" "}
            <em className="font-serif italic text-accent-500">winning campaign.</em>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-100/80">
            Caps, shirts, lessos, parasols, vehicle wraps and street poles —
            printed in Nairobi, priced by the piece, delivered to every county.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#campaign-quote"
              className="rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
            >
              Build a campaign quote
            </Link>
            <a
              href="/downloads/onestop-campaign-profile.pdf"
              data-track="profile_download"
              className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/10"
            >
              Download the profile
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Why ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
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

      {/* ---------- Price table ---------- */}
      <section id="prices" className="scroll-mt-24 bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                Campaign rate card
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-light tracking-tight text-heading">
                What a kit <em className="font-serif italic text-accent-500">costs.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-600">
              Indicative unit prices, minimum {site.minimumRun.toLocaleString()}{" "}
              pieces. Final cost depends on fabric, print coverage and quantity.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Campaign merchandise prices and minimum order quantities
              </caption>
              <thead className="bg-surface text-xs uppercase tracking-[0.14em] text-ink-400">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Item</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Price</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Minimum</th>
                  <th scope="col" className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {campaignProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-surface/60">
                    <th scope="row" className="px-5 py-4 font-semibold text-heading">
                      {product.name}
                    </th>
                    <td className="px-5 py-4 text-ink-600">{formatPrice(product)}</td>
                    <td className="px-5 py-4 text-ink-600">
                      {product.minimumQuantity !== undefined
                        ? `${product.minimumQuantity.toLocaleString()} pcs`
                        : "Ask us"}
                    </td>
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

          <p className="mt-4 text-xs text-ink-400">
            Prices exclude VAT and delivery. Pole rental is per pole for the
            agreed period; production is a one-off charge.
          </p>
        </div>
      </section>

      {/* ---------- Timeline ---------- */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr]">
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

      {/* ---------- Brochure + quote ---------- */}
      <section id="campaign-quote" className="scroll-mt-24 bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
              Take the profile to your{" "}
              <em className="font-serif italic text-accent-500">committee.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              The full campaign profile has every line, price and contact in one
              PDF — the same document our team hands over in meetings.
            </p>

            <a
              href="/downloads/onestop-campaign-profile.pdf"
              data-track="profile_download"
              className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-brand-500"
            >
              <span>
                <span className="block text-sm font-semibold text-heading">
                  One Stop campaign profile
                </span>
                <span className="block text-xs text-ink-400">PDF · 21 pages, 2 MB</span>
              </span>
              <span className="text-sm font-semibold text-accent-600">Download</span>
            </a>

            <p className="mt-6 text-xs leading-relaxed text-ink-400">
              Prefer a printed copy? Walk in at Kilome Road on any working day,{" "}
              {site.hours.toLowerCase()}.
            </p>
          </div>

          <QuoteForm />
        </div>
      </section>
    </>
  );
}
