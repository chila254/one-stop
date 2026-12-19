import type { Metadata } from "next";
import { DM_Sans, Fraunces, Space_Mono } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/analytics";
import AppChrome from "@/components/app-chrome";
import { QuoteBasketProvider } from "@/components/quote-basket";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import WhatsAppFloat from "@/components/whatsapp-float";
import { site } from "@/data/site";
import { baseUrl } from "@/lib/base-url";

/*
  next/font downloads the fonts at build time and serves them from your own
  domain. DM Sans carries the body copy; Fraunces handles the editorial
  headlines and italic accents. Both expose CSS custom properties that
  globals.css maps onto --font-sans and --font-serif.
*/
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

/*
  Space Mono is only used for small technical labels and stats. It keeps the
  data/schedule details legible without making the whole interface mono.
*/
const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  /* metadataBase makes relative canonicals and image URLs absolute. */
  metadataBase: new URL(baseUrl),
  title: "One Stop Garments | Apparel & Uniform Manufacturer in Kenya",
  description:
    "Corporate, safety, uniform and political apparel — shirts, suits, reflector jackets, overalls, scrubs, school and hotel uniforms, caps, T-shirts, lesos, bandanas, head wraps, tote bags and Maasai fleece. Made and printed in Nairobi.",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_KE",
    title: "One Stop Garments | Apparel & Uniform Manufacturer in Kenya",
    description:
      "Corporate, safety, uniform and political apparel — shirts, suits, reflector jackets, overalls, scrubs, school and hotel uniforms, caps, T-shirts, lesos, bandanas, head wraps, tote bags and Maasai fleece. Made and printed in Nairobi.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
};

/*
  LocalBusiness structured data.

  This is what lets Google show the business with its phone number, address,
  opening hours and map pin in search and Maps results. Values come from
  data/site.ts so they can never drift from the page.
*/
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.tagline,
  url: baseUrl,
  image: `${baseUrl}${site.logo}`,
  logo: `${baseUrl}${site.logo}`,
  telephone: site.phones[0].replace(/\s+/g, ""),
  priceRange: "KES",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.addressLines.join(", "),
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.location.lat,
    longitude: site.location.lng,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:00",
  },
  areaServed: "Kenya",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /*
      suppressHydrationWarning: the theme script below adds `dark` to <html>
      before React hydrates, so the server HTML and the live DOM differ by that
      one class on purpose. Without this, React reports a hydration mismatch on
      every visit that starts in dark mode.
    */
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-screen flex-col bg-surface font-sans text-ink-900">
        {/* Runs before the body paints, so a dark-mode visitor never sees a
            white flash. Kept tiny and inline on purpose. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <QuoteBasketProvider>
          <AppChrome
            header={<SiteHeader />}
            footer={<SiteFooter />}
            whatsapp={<WhatsAppFloat />}
          >
            {children}
          </AppChrome>
        </QuoteBasketProvider>
        <Analytics />
      </body>
    </html>
  );
}

