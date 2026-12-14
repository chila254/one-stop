import Image from "next/image";
import Link from "next/link";
import MediaVideo from "@/components/media-video";
import ProductCard from "@/components/product-card";
import { getProductById, products, type Product } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/data/site";

/** Products highlighted on the home page. The full catalogue comes later. */
const featuredProductIds = [
  "t-shirts",
  "caps",
  "bucket-hats",
  "hoodies",
  "reflector-jackets",
  "tote-bags",
  "lessos",
  "vehicle-branding",
];

const featuredProducts = featuredProductIds
  .map((id) => getProductById(id))
  .filter((product): product is Product => product !== undefined);

const stats = [
  { value: site.minimumRun.toLocaleString(), label: "Minimum pieces per run" },
  { value: String(products.length), label: "Product lines" },
  { value: "3", label: "Phone lines, one team" },
];

/*
  AI-generated imagery and films (public/images, public/video).
  Every logo is an invented abstract emblem — a circle, a swoosh, a sun, a
  diamond. No real company, party, flag or candidate appears, and there is
  no readable text in any shot.
*/
const sectorMedia = [
  {
    id: "corporate-branding",
    video: "/video/corporate.mp4",
    poster: "/images/corporate-team.jpg",
    alt: "A corporate team in matching purple polos with a small invented diamond emblem, filmed in an office corridor",
  },
  {
    id: "political-campaigns",
    video: "/video/campaign.mp4",
    poster: "/images/campaign-rally.jpg",
    alt: "A campaign crowd in teal t-shirts with an invented orange sun emblem, holding blank placards at golden hour",
  },
];

/* Page-local tile: promotional work is not a third Service record, so the
   union type in data/services.ts stays exactly "corporate" | "political". */
const promotionalTile = {
  title: "Promotional & events",
  description:
    "Giveaways and event gear people actually keep — decorated, packed and ready for the day.",
  items: ["Tote bags", "Wristbands", "Event giveaways"],
  image: "/images/merch-flatlay.jpg",
  alt: "A tote bag, mug, cap and folded t-shirt decorated with the same invented orange and teal emblem",
};

/** Generic audience words for the marquee strip — types of teams, not clients. */
const audienceWords = [
  "Banks & SACCOs",
  "Campaign teams",
  "Events & activations",
  "Schools & churches",
  "NGOs & programmes",
  "Retail & hospitality",
];

const processSteps = [
  {
    title: "Brief & quote",
    description:
      "Share your quantities, artwork and deadline. We reply with cost and a production timeline.",
  },
  {
    title: "Artwork & proof",
    description:
      "We place your logo and confirm colours, sizes and fabric with you before a single piece is made.",
  },
  {
    title: "Print & finish",
    description:
      "Digital printing and finishing happen here in our Nairobi workshop.",
  },
  {
    title: "Finish & pack",
    description:
      "Trimming, folding and packing by size and colour, ready to hand out or sell.",
  },
  {
    title: "Quality check",
    description:
      "Every run is counted and checked against your approved sample before it leaves.",
  },
  {
    title: "Delivery",
    description:
      "Collect from Kilome Road, or we deliver to your team anywhere in Kenya.",
  },
];

const reasons = [
  {
    title: "One supplier, start to finish",
    description:
      "Design, printing, finishing and delivery happen under one roof, so nothing gets lost between vendors.",
  },
  {
    title: "Built for volume",
    description:
      "Our minimum runs start at 1,000 pieces and scale up — campaigns and corporates both ship on time.",
  },
  {
    title: "Nairobi-based, nationwide reach",
    description:
      "Walk in at Kilome Road or have your order delivered to any county.",
  },
];

/** Italic serif accent word, in the editorial headline style. */
function Accent({ children }: { children: string }) {
  return <em className="font-serif font-normal italic text-accent-500">{children}</em>;
}

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero: full-bleed film ---------- */}
      <section className="relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 -z-10">
          <MediaVideo
            src="/video/hero.mp4"
            poster="/images/hero-printing.jpg"
            alt="Inside the One Stop workshop: a digital printing press and stacks of folded branded t-shirts"
            priority
            sizes="100vw"
            className="size-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/20" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-28 sm:pb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-400">
            Corporate · Political · Promotional
          </p>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,7vw,5.2rem)] font-light leading-[0.98] tracking-tight">
            Clothing that puts <Accent>your name</Accent> on every street.
          </h1>

          <div className="mt-8 flex flex-col gap-8 border-t border-white/20 pt-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-base leading-relaxed text-ink-100/80">
              One Stop Garments designs, prints and delivers branded apparel
              and signage for companies, campaigns and events across Kenya.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/quote"
                className="rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
              >
                Request a quote
              </Link>
              <Link
                href="/products"
                className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/10"
              >
                Browse products
              </Link>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-accent-500">
                  {stat.value}
                </dd>
                <p className="mt-1 text-xs leading-snug text-ink-100/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Audience marquee ---------- */}
      <section
        aria-label="Teams we brand for"
        className="group overflow-hidden border-b border-line bg-surface py-5"
      >
        <div className="marquee-track flex w-max items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex items-center gap-10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                Made for
              </span>
              {audienceWords.map((word) => (
                <span key={word} className="whitespace-nowrap text-sm font-medium text-ink-600">
                  {word}
                  <span aria-hidden="true" className="pl-10 text-accent-500">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Statement band ---------- */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="max-w-4xl text-[clamp(1.5rem,3.2vw,2.4rem)] font-light leading-[1.25] tracking-tight text-heading">
            We design and print for the teams that need to be{" "}
            <Accent>recognised</Accent> — from a branch of forty staff to a
            campaign that reaches every county.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-4 text-sm text-ink-600">
            <p className="font-semibold uppercase tracking-[0.16em] text-brand-600">
              In-house in Nairobi
            </p>
            <p>Digital garment printing</p>
            <p>Large-format printing</p>
            <p>Promotional merchandise</p>
            <p>Vehicle &amp; pole branding</p>
          </div>
        </div>
      </section>

      {/* ---------- Sectors / Services ---------- */}
      <section id="services" className="scroll-mt-24 bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.05] tracking-tight text-heading">
              One workshop, <Accent>every kind</Accent> of team.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-ink-600">
              The same quality control applies whether you are outfitting a bank
              branch or a nationwide campaign.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, index) => {
              const media = sectorMedia.find((item) => item.id === service.id);
              return (
                <article
                  key={service.id}
                  className="group relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl bg-brand-950"
                >
                  {media !== undefined && (
                    <MediaVideo
                      src={media.video}
                      poster={media.poster}
                      alt={media.alt}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="absolute inset-0 size-full transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/60 to-transparent" />

                  <div className="relative z-10 p-7 pb-8 text-white">
                    <p className="font-serif text-sm italic text-accent-400">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 text-2xl font-medium tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-100/80">
                      {service.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white/90"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}

            {/* Promotional tile (page-local) */}
            <article className="group relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl bg-brand-900">
              <div className="absolute inset-0">
                <Image
                  src={promotionalTile.image}
                  alt={promotionalTile.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/60 to-transparent" />

              <div className="relative z-10 p-7 pb-8 text-white">
                <p className="font-serif text-sm italic text-accent-400">03</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">
                  {promotionalTile.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-100/80">
                  {promotionalTile.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {promotionalTile.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#products"
                  className="mt-5 inline-block text-sm font-semibold text-accent-400 underline decoration-accent-500/50 underline-offset-4 hover:text-white"
                >
                  See products
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- Products ---------- */}
      <section id="products" className="scroll-mt-24 bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                {products.length} lines, one catalogue
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-light tracking-tight text-heading">
                Popular <Accent>products</Accent>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-600">
              Indicative pricing from our current catalogue. Final cost depends
              on fabric, print method and quantity.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/products"
              className="rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              See all {products.length} lines &amp; prices
            </Link>
            <Link
              href="/campaign"
              className="text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
            >
              Campaign kit pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Showcase ---------- */}
      <section id="showcase" className="scroll-mt-24 bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.05] tracking-tight text-heading">
              Made, printed, <Accent>worn.</Accent>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-ink-600">
              The same mark printed on a cap, a polo and a tote bag. If it
              wears, we brand it.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <figure className="self-start overflow-hidden rounded-3xl border border-line lg:col-span-2">
              <MediaVideo
                src="/video/craft.mp4"
                poster="/images/merch-flatlay.jpg"
                alt="A flat-lay of printed merchandise — tote bag, mug, cap and t-shirt with an invented emblem — then a team wearing matching printed polos"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="aspect-[16/9]"
              />
              <figcaption className="border-t border-line px-6 py-4 text-sm text-ink-600">
                Printed, packed and worn — your mark placed exactly where it
                will appear.
              </figcaption>
            </figure>

            <div className="flex flex-col gap-6">
              <figure className="overflow-hidden rounded-3xl border border-line bg-card">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/work/corporate-team.webp"
                    alt="Two staff in matching printed polos at an office reception desk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-line px-6 py-4 text-sm text-ink-600">
                  Branch uniform — printed, sized and bagged before dispatch.
                </figcaption>
              </figure>

              <div className="flex flex-1 flex-col justify-between rounded-3xl bg-brand-900 p-7 text-white">
                <h3 className="text-2xl font-light tracking-tight">
                  Bring us <Accent>your artwork.</Accent>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-100/80">
                  A logo file, a sketch, or an idea spoken on the phone — we
                  will show you where it lands before we print.
                </p>
                <a
                  href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                  className="mt-6 inline-block rounded-full bg-accent-500 px-6 py-3 text-center text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
                >
                  Call {site.phones[0]}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Recent work ---------- */}
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-500">
                Recent work
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-light tracking-tight">
                In the <Accent>field.</Accent>
              </h2>
            </div>
            <Link
              href="/work"
              className="text-sm font-semibold text-accent-400 underline decoration-accent-500/50 underline-offset-4 hover:text-white"
            >
              See all work →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                image: "/work/campaign-crowd.webp",
                title: "Rally day, in matching caps",
                meta: "12,000 caps and tees",
              },
              {
                image: "/work/merchandise-kit.webp",
                title: "A welcome kit for new branches",
                meta: "Five pieces, packed flat",
              },
              {
                image: "/products/vehicle-branding.webp",
                title: "Turning a fleet into a signboard",
                meta: "Nine vans in eight days",
              },
            ].map((item) => (
              <Link
                key={item.image}
                href="/work"
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-900">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-400">
                    {item.meta}
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section id="process" className="scroll-mt-24 bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
              How it works
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.05] tracking-tight text-heading">
              Brief to delivery, <Accent>one roof.</Accent>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-600">
              From a first phone call to a counted delivery — one team is
              accountable for all of it.
            </p>
          </div>

          <ol className="divide-y divide-line border-t border-line">
            {processSteps.map((step, index) => (
              <li key={step.title} className="flex gap-6 py-6">
                <span className="w-10 shrink-0 font-serif text-2xl italic text-accent-500">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-heading">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Why us ---------- */}
      <section id="why-us" className="scroll-mt-24 bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <h2 className="max-w-2xl text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.05] tracking-tight text-heading">
            Why teams <Accent>keep coming back</Accent>
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {reasons.map((reason, index) => (
              <div key={reason.title} className="border-t-2 border-accent-500 pt-5">
                <p className="text-xs font-semibold text-ink-400">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-heading">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="scroll-mt-24 bg-brand-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-500">
              Contact
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.03] tracking-tight">
              Tell us what you need <Accent>branded.</Accent>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-100/80">
              Send your quantity, artwork and deadline. We will reply with a
              quote and a production timeline.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                className="rounded-full bg-accent-500 px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
              >
                Call {site.phones[0]}
              </a>
              <a
                href={`tel:${site.phones[2].replace(/\s+/g, "")}`}
                className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-white/60 hover:bg-white/5"
              >
                Call {site.phones[2]}
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-500">
              Visit the workshop
            </p>

            {/* The address itself is a link — tapping it opens Maps at the pin. */}
            <a
              href={site.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-base leading-relaxed text-ink-100/80 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-accent-500"
            >
              <address className="not-italic">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
            </a>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={site.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-brand-950 transition-colors hover:bg-accent-100"
              >
                Open in Google Maps
              </a>
              <a
                href={site.location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold transition-colors hover:border-white/60 hover:bg-white/5"
              >
                Get directions
              </a>
            </div>

            {/* Native <details>: the map iframe loads only when opened. */}
            <details className="group mt-6">
              <summary className="cursor-pointer list-none text-sm font-semibold text-accent-500 underline decoration-accent-500/40 underline-offset-4 hover:decoration-accent-500 [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Show location on map</span>
                <span className="hidden group-open:inline">Hide map</span>
              </summary>
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/15">
                <iframe
                  src={site.location.embedUrl}
                  title="One Stop Garments workshop location on Google Maps"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 bg-line"
                />
              </div>
            </details>

            <p className="mt-6 text-sm leading-relaxed text-ink-100/60">
              {site.hours}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
