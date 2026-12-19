import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/reveal";
import HeroReel from "@/components/hero-reel";
import FaqAccordion from "@/components/faq-accordion";
import { site } from "@/data/site";

/* ─────────────────────────────────────────────
   Static data
───────────────────────────────────────────── */

/* Hero reel slides — model photography */
const heroSlides = [
  { src: "/heroes/hero-corp-woman.webp",    alt: "Woman in a tailored navy corporate suit" },
  { src: "/heroes/hero-corp-man.webp",      alt: "Man in a charcoal corporate suit" },
  { src: "/heroes/hero-corp-dress.webp",    alt: "Woman in a charcoal corporate skirt and blazer" },
  { src: "/heroes/hero-guard-woman.webp",   alt: "Woman in a navy security guard uniform" },
  { src: "/heroes/hero-guard-man.webp",     alt: "Man in a navy security guard uniform" },
];

const collections = [
  {
    id: "corporate",
    label: "Corporate",
    description: "Shirts, blouses, suits, dresses, skirts & jackets for office and front-of-house teams.",
    image: "/products/corporate-shirts-blouses.webp",
    alt: "Woman in a tailored white corporate shirt",
    href: "/products#cat-corporate",
    accent: "bg-brand-900",
    items: ["Shirts & blouses", "Suits", "Dresses & skirts", "Jackets", "Maasai fleece"],
  },
  {
    id: "safety",
    label: "Safety",
    description: "Hard-wearing workwear for field, workshop and site crews.",
    image: "/products/reflector-jackets.webp",
    alt: "Man in a high-visibility yellow reflector jacket",
    href: "/products#cat-safety",
    accent: "bg-leaf-700",
    items: ["Reflector jackets", "Overalls", "Dust coats", "Rain coats"],
  },
  {
    id: "uniforms",
    label: "Uniforms",
    description: "Complete uniform programmes for clinics, schools, hotels and airlines.",
    image: "/products/scrubs.webp",
    alt: "Healthcare worker in teal medical scrubs",
    href: "/products#cat-uniforms",
    accent: "bg-accent-500",
    items: ["Scrubs", "School uniforms", "Hotel uniforms", "Cabin crew"],
  },
  {
    id: "political",
    label: "Political",
    description: "High-volume campaign items — caps, T-shirts, lesos, bandanas & tote bags.",
    image: "/products/polyester-caps.webp",
    alt: "Man wearing a navy polyester cap with an orange logo",
    href: "/products#cat-political",
    accent: "bg-brand-950",
    items: ["Caps", "T-shirts", "Lesos", "Bandanas", "Head wraps", "Tote bags"],
  },
];

const featuredProducts = [
  { src: "/products/corporate-shirts-blouses.webp", label: "Corporate shirts",  href: "/products/corporate-shirts-blouses" },
  { src: "/products/overalls.webp",                 label: "Overalls",          href: "/products/overalls" },
  { src: "/products/school-uniforms.webp",          label: "School uniforms",   href: "/products/school-uniforms" },
  { src: "/products/polyester-tshirts.webp",        label: "Campaign T-shirts", href: "/products/polyester-tshirts" },
  { src: "/products/tote-bags.webp",                label: "Tote bags",         href: "/products/tote-bags" },
];

/* Why choose us */
const trustPillars = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Quality you can see",
    body: "Every order goes through fabric checks, stitching verification and a final inspection before it leaves the workshop. If it doesn't meet the standard, it doesn't ship.",
    bullets: ["Fabric and weight checked on arrival", "Stitching and finish inspected per piece", "Packed by size and labelled for delivery"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Reliable timelines",
    body: "We give you a production date at the quote stage and work backwards from your deadline. If anything changes we tell you early — not the day before collection.",
    bullets: ["Written timeline at every stage", "Sample approval before full production", "On-time delivery or early communication"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Fabric that fits the job",
    body: "We select fabric that suits the work — not just the look. Each product line uses materials chosen for durability, comfort and washability in real working conditions.",
    bullets: ["Fabric matched to the garment's end use", "Consistent weight and weave across the run", "Options for different climates and shift lengths"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "One team, one contact",
    body: "From the first quote to the final delivery, you deal with one person who knows your order. No call centres, no being passed around — just a direct line to the people doing the work.",
    bullets: ["Single point of contact per order", "Direct WhatsApp line", "Responsive within the same business day"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1" /><path d="M16 8h4l3 3v4h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: "Delivered across Kenya",
    body: "We pack finished orders by size and branch, then deliver to all 47 counties. If you're in Nairobi, collect from our Kilome Road workshop — or we come to you.",
    bullets: ["All 47 counties covered", "Packed by size and location", "Collect or delivery — your choice"],
  },
];

/* Scrolling ticker items */
const tickerItems = [
  "Corporate shirts", "Safety overalls", "School uniforms", "Hotel uniforms",
  "Reflector jackets", "Campaign caps", "Medical scrubs", "Tote bags",
  "Cabin crew wear", "Dust coats", "Lesos & head wraps", "Maasai fleece",
  "Corporate suits", "Rain coats", "Cabin crew uniforms", "Polyester T-shirts",
];

const processSteps = [
  { n: "01", title: "Brief & quote",      body: "Share quantities, product mix, artwork and your deadline. We reply with a written quote and a production timeline, usually within 24 hours." },
  { n: "02", title: "Sample & approval",  body: "We confirm fabric, colour, sizing and logo placement on a physical sample before the full run is cut." },
  { n: "03", title: "Make, finish, pack", body: "Cutting, stitching and packing all happen under one roof in our Nairobi workshop. Logo application — embroidery or print — is added on request." },
  { n: "04", title: "Deliver",            body: "Collect from Kilome Road, Nairobi, or have the finished order delivered to your team anywhere in Kenya." },
];

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-brand-950 text-white min-h-[90svh]">
        {/* Full-bleed image reel background */}
        <div className="absolute inset-0 z-0">
          <HeroReel
            slides={heroSlides}
            label="A showcase reel of One Stop Garments apparel — corporate wear, safety gear, uniforms and campaign items made in Nairobi."
          />
        </div>

        {/* Scrim for legibility */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-950/85 via-brand-950/40 to-brand-950/20 pointer-events-none" />

        {/* Content */}
        <div className="relative z-20 mx-auto flex min-h-[90svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-6 sm:pb-20 lg:px-8">
          <p className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-400">
            <span className="h-px w-7 bg-accent-400" aria-hidden />
            Apparel manufacturer · Nairobi
          </p>

          <h1 className="mt-6 max-w-3xl text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[0.95] tracking-[-0.03em]">
            Apparel made
            <br />
            for work, teams
            <br />
            <em className="font-serif font-normal italic text-accent-400">
              and the moment.
            </em>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/80">
            We make corporate wear, safety gear, uniforms and campaign
            apparel — including tote bags, lesos and Maasai fleece — for
            organisations across Kenya.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-brand-950 transition-all hover:bg-accent-400 hover:shadow-[0_0_0_4px_rgba(245,130,32,0.2)]"
            >
              Request a quote
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/8"
            >
              Browse catalogue →
            </Link>
          </div>

          <p className="mt-10 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">
            One Stop Garments · bespoke apparel manufacturing · trusted to dress leading organisations
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SCROLLING TICKER
      ══════════════════════════════════════ */}
      <div className="overflow-hidden border-y border-line bg-card py-4" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-8">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink-400">
              {item}
              <span className="size-1.5 rounded-full bg-accent-500" />
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════
          COLLECTIONS
      ══════════════════════════════════════ */}
      <section id="collections" className="scroll-mt-20 bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-600">
                Collections
              </p>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.06] tracking-tight text-heading">
                Four collections.{" "}
                <em className="font-serif font-normal italic text-accent-500">One maker.</em>
              </h2>
            </div>
            <Link href="/products" className="shrink-0 text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading">
              Browse all 19 products →
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {collections.map((col, i) => (
              <Reveal key={col.id} delay={i * 60}>
                <Link
                  href={col.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(52,20,89,0.18)]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#efeae2]">
                    <Image
                      src={col.image}
                      alt={col.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/80 to-transparent p-5 pt-10">
                      <span className={`inline-block rounded-full px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white ${col.accent}`}>
                        {col.label}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm leading-relaxed text-ink-600">{col.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {col.items.map((item) => (
                        <li key={item} className="rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-medium text-ink-600">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 transition-colors group-hover:text-heading">
                      Explore {col.label.toLowerCase()}
                      <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FEATURED PRODUCTS STRIP
      ══════════════════════════════════════ */}
      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
          <Reveal className="flex items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-600">
                From the catalogue
              </p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight tracking-tight text-heading">
                A few of our{" "}
                <em className="font-serif font-normal italic text-accent-500">most popular lines.</em>
              </h2>
            </div>
            <Link href="/products" className="shrink-0 text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading">
              See all 19 →
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {featuredProducts.map((p, i) => (
              <Reveal key={p.href} delay={i * 50}>
                <Link href={p.href} className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(52,20,89,0.15)]">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#efeae2]">
                    <Image
                      src={p.src}
                      alt={p.label}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold leading-snug text-heading transition-colors group-hover:text-brand-700">
                      {p.label}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STOCK CLEARANCE
      ══════════════════════════════════════ */}
      <section id="clearance" className="scroll-mt-20 bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-6 rounded-3xl border border-accent-500/40 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-600">
                Stock clearance
              </p>
              <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight tracking-tight text-heading">
                End-of-season <em className="font-serif font-normal italic text-accent-500">clearance.</em>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-600">
                Limited stock of selected lines is released at clearance. This
                will only be available per season — ask us what is in stock
                before it goes.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/quote"
                className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
              >
                Ask about clearance
              </Link>
              <a
                href={`https://wa.me/${site.phones[0].replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHY CHOOSE US
      ══════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <Reveal className="text-center">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-600">
              Why One Stop Garments
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.06] tracking-tight text-heading">
              Everything under{" "}
              <em className="font-serif font-normal italic text-accent-500">one roof.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-600">
              We design, cut, stitch and pack every order in our
              Nairobi workshop. Logo application is available on request —
              embroidery, screen print or digital print, confirmed on the
              sample before the full run.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trustPillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-all duration-200 hover:border-brand-500/30 hover:shadow-[0_8px_30px_-8px_rgba(52,20,89,0.12)]">
                  {/* Icon */}
                  <div className="flex size-11 items-center justify-center rounded-xl bg-brand-900/8 text-brand-700">
                    {pillar.icon}
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-heading">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{pillar.body}</p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {pillar.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-xs text-ink-600">
                        <span className="mt-1 size-1.5 shrink-0 rounded-full bg-accent-500" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          HOW WE WORK
      ══════════════════════════════════════ */}
      <section id="process" className="scroll-mt-20 bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-[#efeae2]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/products/hotel-uniforms.webp"
                    alt="Hotel staff in matching One Stop Garments uniforms"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/80 to-transparent p-7 pt-14">
                  <p className="font-serif text-2xl font-normal leading-tight text-white">
                    Made in Nairobi.{" "}
                    <em className="italic text-accent-400">Delivered across Kenya.</em>
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-600">
                How we work
              </p>
              <h2 className="mt-4 text-[clamp(1.8rem,3.5vw,3rem)] font-light leading-[1.06] tracking-tight text-heading">
                Brief to delivery,{" "}
                <em className="font-serif font-normal italic text-accent-500">clearly.</em>
              </h2>

              <ol className="mt-8 divide-y divide-line border-y border-line">
                {processSteps.map((step) => (
                  <li key={step.n} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                    <span className="font-mono text-xs font-bold text-accent-500">{step.n}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-heading">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-600">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/quote"
                  className="rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  Start with a quote
                </Link>
                <a
                  href={`https://wa.me/${site.phones[0].replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
                >
                  WhatsApp us
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ
      ══════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:items-start">

            {/* Left — heading + CTA */}
            <Reveal>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-600">
                Before you order
              </p>
              <h2 className="mt-4 text-[clamp(2rem,3.8vw,3rem)] font-light leading-[1.06] tracking-tight text-heading">
                Questions we{" "}
                <em className="font-serif font-normal italic text-accent-500">get asked most.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Can&apos;t find what you need? WhatsApp us directly — we respond
                within the same business day.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a
                  href={`https://wa.me/${site.phones[0].replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
                >
                  {/* WhatsApp icon */}
                  <svg viewBox="0 0 448 512" className="size-4 shrink-0" fill="currentColor" aria-hidden>
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                  </svg>
                  Chat on WhatsApp
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
                >
                  Request a quote
                </Link>
              </div>
            </Reveal>

            {/* Right — accordion */}
            <Reveal delay={80}>
              <div className="rounded-2xl border border-line bg-card px-6 py-2">
                <FaqAccordion />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          LOCATION
      ══════════════════════════════════════ */}
      <section id="location" className="scroll-mt-20 bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-600">
                Find us
              </p>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-light leading-[1.06] tracking-tight text-heading">
                Visit the workshop on{" "}
                <em className="font-serif font-normal italic text-accent-500">Kilome Road.</em>
              </h2>
              <address className="mt-5 not-italic text-base leading-relaxed text-ink-600">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-sm text-ink-600">{site.hours}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={site.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  Open in Google Maps
                </a>
                <a
                  href={site.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
                >
                  Get directions →
                </a>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="overflow-hidden rounded-3xl border border-line bg-surface">
                <iframe
                  title={`Map showing ${site.location.placeName} on Google Maps`}
                  src={site.location.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-[320px] w-full sm:h-[380px]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA BAND
      ══════════════════════════════════════ */}
      <section id="contact" className="scroll-mt-20 bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-400">
                Start a project
              </p>
              <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.8rem)] font-light leading-[1.02] tracking-tight">
                Need apparel for your team
                <br />
                or{" "}
                <em className="font-serif font-normal italic text-accent-400">your campaign?</em>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">
                Tell us what you need, the quantity and your timeline. We will
                suggest the right product mix and confirm the quote in writing.
              </p>

              {/* Quick trust strip */}
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {["Made in Nairobi", "Cutting & stitching in-house", "Delivery countrywide", "Reply within 24 hours"].map((p) => (
                  <li key={p} className="flex items-center gap-2 text-xs text-white/50">
                    <span className="size-1.5 rounded-full bg-accent-500" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
              <Link
                href="/quote"
                className="rounded-full bg-accent-500 px-8 py-4 text-center text-sm font-semibold text-brand-950 transition-all hover:bg-accent-400 hover:shadow-[0_0_0_4px_rgba(245,130,32,0.2)]"
              >
                Request a quote
              </Link>
              <a
                href={`https://wa.me/${site.phones[0].replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-8 py-4 text-center text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/8"
              >
                WhatsApp us
              </a>
              <a
                href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                className="text-center text-sm font-medium text-white/40 hover:text-white/80"
              >
                {site.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
