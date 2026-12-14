"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/components/nav-links";
import { site } from "@/data/site";

/*
  Phone-sized menu.

  On small screens the five nav links plus the quote button do not fit on one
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
        className="flex size-11 items-center justify-center rounded-full border border-line text-heading transition-colors hover:border-brand-500"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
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
          className="absolute inset-x-0 top-full border-b border-line bg-card shadow-lg shadow-ink-900/5"
        >
          <nav aria-label="Main" className="mx-auto max-w-6xl px-5 py-4">
            <ul className="divide-y divide-line">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-base font-medium text-heading"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/quote"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-full bg-accent-500 px-5 py-3 text-center text-sm font-semibold text-brand-950"
            >
              Get a quote
            </Link>

            <a
              href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
              className="mt-3 block pb-2 text-center text-sm text-ink-600"
            >
              Call {site.phones[0]}
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
