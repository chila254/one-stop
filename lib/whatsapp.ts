import { site } from "@/data/site";

/*
  One place that knows how to talk to WhatsApp.

  wa.me needs digits only — no "+", spaces or dashes — so
  "+254 731 772 399" becomes "254731772399". Keeping this here means the
  floating button, the quote flow and the product pages all dial the same
  number, and changing it once in data/site.ts updates all of them.
*/
export const whatsappNumber = site.phones[0].replace(/\D/g, "");

/** Builds a click-to-chat link with the message already typed in. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
