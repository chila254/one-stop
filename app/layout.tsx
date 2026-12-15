import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/analytics";
import { QuoteBasketProvider } from "@/components/quote-basket";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import WhatsAppFloat from "@/components/whatsapp-float";
import { site } from "@/data/site";
import { baseUrl } from "@/lib/base-url";

/*
  next/font downloads the font at build time and serves it from your own
  domain. `variable` exposes it as a CSS custom property (--font-geist-sans),
  which globals.css then uses inside --font-sans.
*/
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  /* metadataBase makes relative canonicals and image URLs absolute. */
  metadataBase: new URL(baseUrl),
  title: "One Stop Garments | Corporate & Political Branding in Kenya",
  description:
    "Branded apparel, corporate gifts, campaign merchandise, vehicle branding and street pole signage. Printed and delivered from Nairobi.",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_KE",
    title: "One Stop Garments | Corporate & Political Branding in Kenya",
    description:
      "Branded apparel, corporate gifts, campaign merchandise, vehicle branding and street pole signage. Printed and delivered from Nairobi.",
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
    streetAddress: "2nd Floor, New Meloniah Building, Junction of Kilome Rd & Keekorok Road",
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
    <html lang="en" className={geistSans.variable} suppressHydrationWarning>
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
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </QuoteBasketProvider>
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  );
}
