import type { Metadata } from "next";
import Link from "next/link";
import EstimateForm from "@/components/estimate-form";
import QuoteForm from "@/components/quote-form";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Request a Quote | One Stop Garments",
  description:
    "Tell us the product, quantity and deadline and we reply with cost and a production timeline. Printed in Nairobi, delivered countrywide.",
  alternates: { canonical: "/quote" },
};

const steps = [
  {
    title: "You send the brief",
    description:
      "Product, quantity, colours, sizes and the date you need it in hand. A logo file helps but is not required.",
  },
  {
    title: "We quote in writing",
    description:
      "Cost per piece, the total, and how long production will take. No verbal prices that change later.",
  },
  {
    title: "Artwork and proof",
    description:
      "We place your logo and send a proof for approval before anything is printed.",
  },
  {
    title: "Print, check, deliver",
    description:
      "We print, count and check the run, then you collect in Nairobi or we deliver to your team.",
  },
];

export default function QuotePage() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600">
            Request a quote
          </p>
          <h1 className="mt-4 text-[clamp(2.2rem,4.8vw,3.6rem)] font-light leading-[1.03] tracking-tight text-heading">
            Tell us what you need{" "}
            <em className="font-serif italic text-accent-500">branded.</em>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-600">
            We quote from the brief, not from a form letter. The more you tell us
            — quantity, colours, deadline, county — the more exact the price.
          </p>

          <ol className="mt-10 divide-y divide-line border-y border-line">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5 py-5">
                <span className="w-8 shrink-0 font-serif text-xl italic text-accent-500">
                  0{index + 1}
                </span>
                <div>
                  <h2 className="text-base font-bold text-heading">{step.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 text-sm leading-relaxed text-ink-600">
            <p className="font-semibold text-heading">Or talk to us directly</p>
            <ul className="mt-2 space-y-1">
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="hover:text-heading"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-ink-400">{site.hours}</p>
            <Link
              href="/#contact"
              className="mt-4 inline-block font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
            >
              Find the workshop on the map →
            </Link>
          </div>
        </div>

        <div className="space-y-8">
          <QuoteForm />
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}
