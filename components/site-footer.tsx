import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

// Phones/address come from data/site.ts (Day 2) — one source of truth.

// Next.js 16 prerenders the footer, and a computed `new Date()` is treated as
// unstable. A plain constant keeps the build deterministic.
const COPYRIGHT_YEAR = 2026;

export default function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-ink-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          {/* The logo is a raster on white, so it sits on a white plate. */}
          <span className="inline-block rounded-xl bg-white px-3 py-2">
            <Image
              src={site.logo}
              alt={site.name}
              width={1000}
              height={341}
              className="h-10 w-auto"
            />
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
            {site.tagline}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-500">
            Visit us
          </p>
          <address className="mt-3 text-sm not-italic leading-relaxed text-ink-400">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-500">
            Talk to us
          </p>
          <ul className="mt-3 space-y-1 text-sm text-ink-400">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-xs text-ink-400">
          <p>
            © {COPYRIGHT_YEAR} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <Link href="/products" className="hover:text-white">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link href="/campaign" className="hover:text-white">
                  Campaigns
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-white">
                  Request a quote
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
