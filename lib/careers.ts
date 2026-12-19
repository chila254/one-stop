import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPrisma } from "@/lib/prisma";

export const CAREERS_CACHE_TAG = "careers";

export type CareersContentView = {
  intro: string;
  emptyTitle: string;
  emptyMessage: string;
  artworkUrl: string | null;
  artworkAlt: string | null;
};

export type CareerOpeningView = {
  id: string;
  title: string;
  employmentType: string;
  location: string;
  description: string;
  artworkUrl: string | null;
  artworkAlt: string | null;
  sortOrder: number;
  published: boolean;
};

/** Shown before the database row exists, or if the database is unreachable. */
export const defaultCareersContent: CareersContentView = {
  intro:
    "We are a growing apparel workshop on Kilome Road, Nairobi. If you can cut, stitch, print, organise or sell, we would like to hear from you.",
  emptyTitle: "No open roles right now.",
  emptyMessage:
    "We are not hiring at the moment, but we are always glad to meet good people. Send us a short message on WhatsApp and we will keep your details on file for the next intake.",
  artworkUrl: null,
  artworkAlt: null,
};

/*
  Public careers data. Cached under the "careers" tag; admin actions call
  updateTag("careers") so the public page changes straight away.
*/
export async function getCareersPageData(): Promise<{
  content: CareersContentView;
  roles: CareerOpeningView[];
}> {
  "use cache";
  cacheTag(CAREERS_CACHE_TAG);
  cacheLife("minutes");

  try {
    const prisma = getPrisma();
    const [content, roles] = await Promise.all([
      prisma.careersContent.findUnique({ where: { id: 1 } }),
      prisma.careerOpening.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
    ]);

    return {
      content: content
        ? {
            intro: content.intro,
            emptyTitle: content.emptyTitle,
            emptyMessage: content.emptyMessage,
            artworkUrl: content.artworkUrl,
            artworkAlt: content.artworkAlt,
          }
        : defaultCareersContent,
      roles: roles.map((role) => ({
        id: role.id,
        title: role.title,
        employmentType: role.employmentType,
        location: role.location,
        description: role.description,
        artworkUrl: role.artworkUrl,
        artworkAlt: role.artworkAlt,
        sortOrder: role.sortOrder,
        published: role.published,
      })),
    };
  } catch (error) {
    console.error("Could not load careers content:", error);
    return { content: defaultCareersContent, roles: [] };
  }
}

/** Fresh list for the admin area (not cached). */
export async function getAdminCareersData(): Promise<{
  content: CareersContentView;
  roles: CareerOpeningView[];
}> {
  const prisma = getPrisma();
  const [content, roles] = await Promise.all([
    prisma.careersContent.findUnique({ where: { id: 1 } }),
    prisma.careerOpening.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
  ]);

  return {
    content: content
      ? {
          intro: content.intro,
          emptyTitle: content.emptyTitle,
          emptyMessage: content.emptyMessage,
          artworkUrl: content.artworkUrl,
          artworkAlt: content.artworkAlt,
        }
      : defaultCareersContent,
    roles: roles.map((role) => ({
      id: role.id,
      title: role.title,
      employmentType: role.employmentType,
      location: role.location,
      description: role.description,
      artworkUrl: role.artworkUrl,
      artworkAlt: role.artworkAlt,
      sortOrder: role.sortOrder,
      published: role.published,
    })),
  };
}
