import Image from "next/image";
import Link from "next/link";
import MediaVideo from "@/components/media-video";
import Reveal from "@/components/reveal";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/data/site";

const stats = [
  { value: site.minimumRun.toLocaleString(), label: "Minimum pieces per run" },
  { value: String(products.length), label: "Apparel & fabric product lines" },
  { value: "4", label: "Collections: corporate, safety, uniforms, political" },
];

const proofPoints = [
  "Made in our Nairobi workshop",
  "Printed, embroidered & stitched in-house",
  "Packed by size and delivered nationwide",
];

const processSteps = [
  {
    number: "01",
    title: "Brief & quote",
    description:
      "Share quantities, product mix, artwork and the date you need the order. We reply with pricing and a production timeline.",
  },
  {
    number: "02",
    title: "Sample & approval",
    description:
      "We confirm fabric, colours, sizing and logo placement before production starts, so the full run matches what you expect.",
  },
  {
    number: "03",
    title: "Make, finish, pack",
    description:
      "Cutting, printing, embroidery, stitching and packing happen under one roof for consistent quality and faster turnaround.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Collect from Kilome Road, Nairobi, or have the finished order delivered to your team anywhere in Kenya.",
  },
];

const fabricItems = [
  {
    image: "/products/tote-bags.webp",
    title: "Tote bags",
    meta: "Light material, branded for events and campaigns",
  },
  {
    image: "/products/maasai-fleece.webp",
    title: "Maasai fleece",
    meta: "Warm fabric pieces for teams and gifting",
  },
  {
    image: "/products/lessos.webp",
    title: "Lesos & wraps",
    meta: "Printed fabric items made for colour and movement",
  },
];

const workHighlights = [
  {
    href: "/work",
    image: "/work/corporate-team.webp",
    eyebrow: "Corporate",
    title: "A consistent look for front-facing teams",
    alt: "Two staff in matching purple corporate shirts at an office reception desk",
  },
  {
    href: "/work",
    image: "/products/reflector-jackets.webp",
    eyebrow: "Safety",
    title: "Workwear built to be seen and worn hard",
    alt: "A high-visibility yellow reflector jacket with reflective strips",
  },
  {
    href: "/campaign",
    image: "/work/campaign-crowd.webp",
    eyebrow: "Political",
    title: "Campaign apparel ready for the crowd",
    alt: "A crowd in matching campaign caps and printed T-shirts at a rally",
  },
];

function Accent({ children }: { children: React.ReactNode }) {
  return <em className="font-serif font-normal italic text-accent-500">{children}</em>;
}

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] ${dark ? "text-accent-400" : "text-brand-700"}`}>
      <span className={`h-px w-7 ${dark ? "bg-accent-400" : "bg-accent-500"}`} aria-hidden />
      {children}
    </p>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 -z-10">
          <MediaVideo
            src="/video/hero-uniforms.mp4"
            srcWebm="/video/hero-uniforms.webm"
            poster="/products/hotel-uniforms.webp"
            alt="A cinematic sequence of uniforms being made and worn — corporate wear, safety gear, school and hotel uniforms, and campaign apparel."
            priority
            sizes="100vw"
            className="size-full"
          />
          <div className="absolute inset-0 bg-brand-950/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/85 via-brand-950/45 to-brand-950/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/20 to-transparent" />
        </div>

        <div className="mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-end px-5 pb-10 pt-32 sm:px-6 sm:pb-14 lg:min-h-[92svh]">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/85 backdrop-blur-md">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-accent-400" />
              </span>
              Apparel manufacturer in Nairobi
            </p>

            <h1 className="mt-7 max-w-4xl text-[clamp(2.8rem,7vw,6.6rem)] font-light leading-[0.94] tracking-[-0.03em]">
              Apparel made for
              <span className="block">
                work, teams and <Accent>the moment.</Accent>
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-100/82 sm:text-lg">
              We make and supply corporate wear, safety gear, uniforms and
              political campaign apparel — including fabric items like tote bags,
              lesos and Maasai fleece — for organisations across Kenya.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center rounded-full bg-accent-500 px-8 py-4 text-sm font-semibold text-brand-950 transition-all duration-200 hover:bg-accent-400 hover:shadow-[0_0_0_5px_rgba(245,130,32,0.16)]"
              >
                Request a quote
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/8"
              >
                Explore the catalogue
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-8 border-t border-white/12 pt-7 lg:grid-cols-[1fr_auto] lg:items-end">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">
              {proofPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span className="size-1 rounded-full bg-accent-400" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>

            <dl className="grid grid-cols-3 gap-6 sm:gap-10">
              {stats.map((stat, index) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className={`text-[clamp(1.5rem,2.6vw,2.2rem)] font-light leading-none ${["text-accent-400", "text-white", "text-leaf-400"][index]}`}>
                    {stat.value}
                  </dd>
                  <p className="mt-2 max-w-[11rem] text-[11px] leading-snug text-white/60">{stat.label}</p>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <a
          href="#collections"
          className="absolute bottom-8 right-6 hidden items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-white sm:inline-flex"
        >
          Scroll
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/25 p-1.5">
            <span className="size-1 animate-bounce rounded-full bg-white/80" />
          </span>
        </a>
      </section>

      {/* Intro */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <SectionLabel>What we make</SectionLabel>
            <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.5vw,3.7rem)] font-light leading-[1.06] tracking-[-0.02em] text-heading">
              Clothes for the people who carry your name, your work and your <Accent>message.</Accent>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:justify-self-end">
            <p className="max-w-md text-base leading-relaxed text-ink-600">
              From office teams and site crews to schools, hospitality staff and
              campaign mobilisation, we produce apparel that looks consistent,
              wears well, and is ready for real use.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 underline decoration-accent-500 decoration-2 underline-offset-4 transition-colors hover:text-heading"
            >
              See all {products.length} product lines <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>
      {/* Collections */}
      <section id="collections" className="scroll-mt-24 bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <Reveal className="flex flex-col gap-6 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel>Collections</SectionLabel>
              <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.5vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em] text-heading">
                Four collections. <Accent>One maker.</Accent>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-600">
              The focus is apparel and fabric-made items — the pieces your team
              wears, carries and uses. Every line can be produced in your colours
              and finished with your logo.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 70}>
                <Link
                  href={service.audience === 'political' ? '/campaign' : `/products#${service.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(52,20,89,0.28)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e1d8]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-brand-950/10 to-transparent" />
                    <div className="absolute left-5 top-5 font-mono text-[10px] font-bold tracking-[0.2em] text-white/75">
                      0{index + 1}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-300">
                        {service.items.length} product lines
                      </p>
                      <h3 className="mt-2 font-serif text-3xl font-normal tracking-tight text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm leading-relaxed text-ink-600">{service.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.items.slice(0, 4).map((item) => (
                        <li key={item} className="rounded-full border border-line bg-card px-3 py-1 text-[11px] font-medium text-ink-600">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors group-hover:text-heading">
                      Explore {service.title.toLowerCase()} <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fabric / made from fabric */}
      <section className="border-y border-brand-950/10 bg-[#ebe5da]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionLabel>Fabric-made items</SectionLabel>
            <h2 className="mt-5 max-w-xl text-[clamp(2rem,4.4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.02em] text-heading">
              More than uniforms. <Accent>Made from fabric.</Accent>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-600">
              We also produce fabric items that support campaigns, events and
              everyday brand visibility — tote bags, Maasai fleece, lesos, head
              wraps and bandanas. Practical, visible, and made to order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products#political" className="rounded-full bg-brand-950 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800">
                See fabric products
              </Link>
              <Link href="/campaign" className="rounded-full border border-brand-950/20 px-7 py-3.5 text-sm font-semibold text-heading transition-colors hover:border-brand-950/45">
                Campaign items
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="grid gap-4 sm:grid-cols-3">
            {fabricItems.map((item) => (
              <div key={item.title} className="group overflow-hidden rounded-3xl border border-brand-950/10 bg-card">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-heading">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.meta}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Campaign / political highlight */}
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 -z-10">
          <MediaVideo
            src="/video/campaign.mp4"
            poster="/images/campaign-rally.jpg"
            alt="A crowd in matching printed campaign T-shirts at a rally"
            sizes="100vw"
            className="size-full"
          />
          <div className="absolute inset-0 bg-brand-950/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/75 to-brand-950/20" />
        </div>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <SectionLabel dark>Political & campaign apparel</SectionLabel>
            <h2 className="mt-5 max-w-3xl text-[clamp(2.1rem,4.8vw,4rem)] font-light leading-[1.03] tracking-[-0.02em]">
              Built for visibility. <Accent>Ready for the crowd.</Accent>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-100/80">
              Polyester caps, T-shirts, lesos, bandanas, head wraps and light tote
              bags — produced in volume, in your colours, and packed for easy distribution.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/campaign" className="rounded-full bg-accent-500 px-8 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400">
                See campaign pricing
              </Link>
              <Link href="/products#political" className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/10">
                View political products
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { label: "Polyester caps", value: "From Ksh 150" },
              { label: "Polyester T-shirts", value: "From Ksh 200" },
              { label: "Lesos", value: "From Ksh 450" },
              { label: "Tote bags", value: "Light material" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur-sm">
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-300">{item.value}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Workshop / process */}
      <section id="process" className="scroll-mt-24 bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal className="relative overflow-hidden rounded-[2rem] bg-brand-950">
              <MediaVideo
                src="/video/craft.mp4"
                poster="/images/merch-flatlay.jpg"
                alt="A flat-lay of printed merchandise followed by a team wearing matching printed polos"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/5] sm:aspect-[5/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <p className="max-w-xs font-serif text-2xl leading-tight text-white sm:text-3xl">
                  Made in Nairobi. <span className="italic text-accent-400">Delivered across Kenya.</span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <SectionLabel>How we work</SectionLabel>
              <h2 className="mt-5 max-w-xl text-[clamp(2rem,4.4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.02em] text-heading">
                A clear process from brief to <Accent>delivery.</Accent>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-600">
                You bring the requirement. We handle the making — with clear
                communication, practical timelines, and consistent finishing.
              </p>

              <ol className="mt-10 space-y-0 divide-y divide-line border-y border-line">
                {processSteps.map((step) => (
                  <li key={step.number} className="grid grid-cols-[auto_1fr] gap-5 py-6">
                    <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-accent-600">{step.number}</span>
                    <div>
                      <h3 className="text-base font-semibold text-heading">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Work / proof */}
      <section id="work" className="scroll-mt-24 bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel>Selected work</SectionLabel>
              <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4.4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.02em] text-heading">
                Made to be worn. <Accent>Made to be seen.</Accent>
              </h2>
            </div>
            <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 underline decoration-accent-500 decoration-2 underline-offset-4 transition-colors hover:text-heading">
              View all work <span aria-hidden>→</span>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {workHighlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <Link href={item.href} className="group block overflow-hidden rounded-[1.75rem] border border-line bg-surface">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e1d8]">
                    <Image src={item.image} alt={item.alt} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-600">{item.eyebrow}</p>
                    <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight text-heading">{item.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="scroll-mt-24 bg-brand-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <SectionLabel dark>Start a project</SectionLabel>
            <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1.02] tracking-[-0.02em]">
              Need apparel made for your team or <Accent>your campaign?</Accent>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-100/75">
              Tell us what you need, the quantity, and your timeline. We’ll help
              you get the right product mix and a clear quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/quote" className="inline-flex items-center rounded-full bg-accent-500 px-8 py-4 text-sm font-semibold text-brand-950 transition-all duration-200 hover:bg-accent-400">
              Request a quote
            </Link>
            <a href={`https://wa.me/${site.phones[0].replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
