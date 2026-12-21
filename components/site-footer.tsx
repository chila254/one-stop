import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { getSiteContent } from "@/lib/site-content";

// Phones/address come from data/site.ts — one source of truth.

// Next.js 16 prerenders the footer, and a computed `new Date()` is treated as
// unstable. A plain constant keeps the build deterministic.
const COPYRIGHT_YEAR = 2026;

const exploreLinks = [
  { href: "/products", label: "Catalogue" },
  { href: "/#collections", label: "Collections" },
  { href: "/campaign", label: "Campaigns" },
  { href: "/work", label: "Work" },
  { href: "/careers", label: "Careers" },
  { href: "/blog", label: "Blog" },
  { href: "/#process", label: "How it works" },
  { href: "/#contact", label: "Contact" },
];

export default async function SiteFooter() {
  const content = await getSiteContent();
  return (
    <footer className="bg-brand-950 text-ink-100">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-400">
              One Stop Garments · Nairobi
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-tight text-white">
              Let’s make something{" "}
              <em className="font-serif italic text-accent-400">people wear.</em>
            </h2>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-3 self-start rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-brand-950 transition-all duration-200 hover:bg-accent-400 hover:shadow-[0_0_0_4px_rgba(245,130,32,0.16)] lg:self-auto"
          >
            Request a quote <span aria-hidden className="text-base leading-none">→</span>
          </Link>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <Link href="/" aria-label="One Stop Garments — home" className="inline-block">
              <span className="inline-block rounded-md bg-white px-3 py-2">
                <Image
                  src={site.logo}
                  alt={site.name}
                  width={1000}
                  height={341}
                  className="h-10 w-auto"
                />
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-100/60">
              {content.tagline}
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-100/40">
              Corporate · Safety · Uniforms · Political
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-400">
              Visit us
            </p>
            <address className="mt-4 text-sm not-italic leading-relaxed text-ink-100/65">
              {content.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-4 text-sm text-ink-100/45">{content.hours}</p>
            <a
              href={site.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-white/70 underline decoration-accent-500 underline-offset-4 transition-colors hover:text-white"
            >
              Open in Google Maps →
            </a>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-400">
              Talk to us
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-100/65">
              <li>
                <a href={`tel:${content.phone.replace(/\s+/g, "")}`} className="transition-colors hover:text-white">
                  {content.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${content.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-400">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-100/65">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-ink-100/40 sm:px-6">
          <p>
            © {COPYRIGHT_YEAR} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Made in Nairobi, Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}