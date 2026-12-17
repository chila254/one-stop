"use client";

import { useState } from "react";

type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  {
    q: "What is the minimum order quantity?",
    a: "Our standard minimum run is 1,000 pieces per product line. For some items like tote bags, bandanas and head wraps we can discuss smaller runs — send us your brief and we'll advise.",
  },
  {
    q: "How do I get a price?",
    a: "Use the quote form on any product page or WhatsApp us directly. Tell us the product, quantity, your colours and any logo or print requirements. We'll come back with a written price and production timeline, usually within 24 hours.",
  },
  {
    q: "Can you add our logo to the garments?",
    a: "Yes — logo application is an extra service we offer on demand. We can arrange embroidery, screen printing or digital printing depending on the garment and fabric. Send us your artwork with the quote request and we'll confirm the best method and any additional cost before anything is confirmed.",
  },
  {
    q: "Can I see a sample before the full run?",
    a: "Yes — we confirm fabric, colour, sizing and logo placement on a physical sample before cutting the full order. Nothing goes to production until you've approved it in writing.",
  },
  {
    q: "How long does production take?",
    a: "Typical turnaround is 10–21 working days after sample approval, depending on quantity and complexity. Campaign items (caps, T-shirts, lesos) are usually at the faster end. Tell us your deadline and we'll plan backwards from it.",
  },
  {
    q: "Do you deliver outside Nairobi?",
    a: "Yes. We deliver nationwide across all 47 counties, packed by size and labelled for each branch or recipient. You can also collect from our workshop on Kilome Road, Nairobi.",
  },
  {
    q: "What file formats do you accept for artwork?",
    a: "We prefer vector files — AI, EPS or SVG. High-resolution PNG or PDF also works. If you only have a low-resolution logo, tell us and our design team can redraw it at no extra charge for large orders.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-line">
      {faqs.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-brand-700"
            >
              <span className="text-base font-semibold text-heading">{item.q}</span>
              {/* Animated +/× icon */}
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-200 ${
                  isOpen ? "border-brand-600 bg-brand-600 text-white rotate-45" : "bg-surface text-ink-400"
                }`}
                aria-hidden
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <line x1="6" y1="1" x2="6" y2="11" />
                  <line x1="1" y1="6" x2="11" y2="6" />
                </svg>
              </span>
            </button>

            {/* Answer — smooth height transition */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-96 pb-5" : "max-h-0"
              }`}
            >
              <p className="text-sm leading-relaxed text-ink-600">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
