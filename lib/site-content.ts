import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { site } from "@/data/site";

export const SITE_CONTENT_CACHE_TAG = "site-content";

export type SiteContentView = {
  siteName: string;
  tagline: string;
  phone: string;
  addressLines: string[];
  hours: string;
  heroHeadline: string;
  heroSubheadline: string;
};

export const defaultSiteContent: SiteContentView = {
  siteName: site.name,
  tagline: site.tagline,
  phone: site.phones[0],
  addressLines: [...site.addressLines],
  hours: site.hours,
  heroHeadline: "Apparel made for work, teams and the moment.",
  heroSubheadline:
    "We make corporate wear, safety gear, uniforms and campaign apparel — including tote bags, lesos and Maasai fleece — for organisations across Kenya.",
};

export async function getSiteContent(): Promise<SiteContentView> {
  "use cache";
  cacheTag(SITE_CONTENT_CACHE_TAG);
  cacheLife("minutes");

  try {
    const prisma = getPrisma();
    const row = await prisma.siteContent.findUnique({ where: { id: 1 } });
    if (!row) return defaultSiteContent;
    return {
      siteName: row.siteName,
      tagline: row.tagline,
      phone: row.phone,
      addressLines: row.addressLines.split("\n").filter((l) => l.trim() !== ""),
      hours: row.hours,
      heroHeadline: row.heroHeadline,
      heroSubheadline: row.heroSubheadline,
    };
  } catch (error) {
    console.error("Could not load site content:", error);
    return defaultSiteContent;
  }
}

export async function getAdminSiteContent() {
  const prisma = getPrisma();
  return prisma.siteContent.findUnique({ where: { id: 1 } });
}