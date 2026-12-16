"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/components/nav-links";
import { site } from "@/data/site";

/*
  Phone-sized menu.

  On small screens the six nav links plus the quote button do not fit on one
  row, and because the header is sticky every extra row costs screen space on
  every page. So below 640px they move into this panel instead.

  It closes when a link is followed, on Escape, and when the button is
  tapped again — the ways a menu like this otherwise traps people.
*/
export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-white/10 bg-brand-950/98 shadow-2xl backdrop-blur-md"
        >
          <nav aria-label="Main" className="mx-auto max-w-6xl px-5 py-5 sm:px-6">
            <ul className="divide-y divide-white/10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-[15px] font-medium tracking-wide text-white/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid gap-3">
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-accent-500 px-5 py-3.5 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-brand-950 transition-colors hover:bg-accent-400"
              >
                Request a quote
              </Link>
              <a
                href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
                className="block rounded-full border border-white/20 px-5 py-3.5 text-center text-sm font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                Call {site.phones[0]}
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
