import Image from "next/image";
import Link from "next/link";
import MobileNav from "@/components/mobile-nav";
import { QuoteBasketButton } from "@/components/quote-basket";
import { navLinks } from "@/components/nav-links";
import ThemeToggle from "@/components/theme-toggle";
import { site } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-800/10 bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" aria-label="One Stop Garments — home">
          {/* Next.js Image optimises and lazy-loads; the file lives in /public. */}
          <Image
            src={site.logo}
            alt={site.name}
            width={1000}
            height={341}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        {/* Full row from 640px up; phones get the menu instead. */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-x-6 text-sm font-medium text-ink-600">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-heading"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <QuoteBasketButton />
          <ThemeToggle />
          <Link
            href="/quote"
            className="hidden rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400 lg:inline-block"
          >
            Get a quote
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
