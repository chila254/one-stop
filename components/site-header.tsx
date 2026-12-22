import Image from "next/image";
import Link from "next/link";
import MobileNav from "@/components/mobile-nav";
import { QuoteBasketButton } from "@/components/quote-basket";
import DesktopNav from "@/components/desktop-nav";
import ThemeToggle from "@/components/theme-toggle";
import { site } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-950/92 text-white backdrop-blur-md supports-[backdrop-filter]:bg-brand-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3.5 sm:px-6">
        <Link href="/" aria-label="One Stop Garments — home" className="shrink-0">
          <span className="inline-block rounded-md bg-white px-3 py-1.5 shadow-sm">
            <Image
              src={site.logo}
              alt={site.name}
              width={1000}
              height={341}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </span>
        </Link>

        {/* Full row from 1024px up; phones get the menu instead. */}
        <DesktopNav />

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden h-5 w-px bg-white/15 lg:block" aria-hidden />
          <QuoteBasketButton />
          <ThemeToggle />
          <Link
            href="/quote"
            className="hidden rounded-full bg-accent-500 px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-950 transition-all duration-200 hover:bg-accent-400 hover:shadow-[0_0_0_4px_rgba(245,130,32,0.16)] lg:inline-flex"
          >
            Request a quote
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}