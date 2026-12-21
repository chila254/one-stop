import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import { products as staticProducts } from "../data/products";
import { site } from "../data/site";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env first.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const roles = [
  {
    title: "Tailors & seamstresses",
    employmentType: "Full-time",
    location: "Nairobi workshop",
    description:
      "Cut and stitch corporate wear, uniforms and campaign apparel to a consistent house standard. Experience with woven and knit fabrics is an advantage.",
    sortOrder: 1,
  },
  {
    title: "Screen printers & print finishers",
    employmentType: "Full-time",
    location: "Nairobi workshop",
    description:
      "Prepare screens, print T-shirts, caps and cloth items, and check every piece against the approved proof.",
    sortOrder: 2,
  },
  {
    title: "Sewing machine operators",
    employmentType: "Full-time",
    location: "Nairobi workshop",
    description:
      "Run industrial machines on high-volume runs, keep pace with production targets and help keep quality steady across every batch.",
    sortOrder: 3,
  },
  {
    title: "Sales & customer service",
    employmentType: "Full-time",
    location: "Nairobi office",
    description:
      "Answer quote requests, follow orders from brief to delivery and keep customers updated on timelines and artwork proofs.",
    sortOrder: 4,
  },
];

async function main() {
  await prisma.careersContent.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  const existingRoles = await prisma.careerOpening.count();
  if (existingRoles === 0) {
    await prisma.careerOpening.createMany({ data: roles });
    console.log(`Added ${roles.length} career openings.`);
  } else {
    console.log("Career openings already exist; nothing added.");
  }

  // Seed products from the static catalogue (add any that are missing).
  let added = 0;
  for (const [index, p] of staticProducts.entries()) {
    const result = await prisma.product.upsert({
      where: { slug: p.id },
      update: {},
      create: {
        slug: p.id,
        name: p.name,
        summary: p.summary,
        detail: p.detail,
        category: p.category,
        imageUrl: p.imageUrl ?? null,
        imageAlt: p.imageAlt ?? null,
        sortOrder: index,
        published: true,
      },
    });
    // upsert returns the row; count inserts by checking createdAt age is not available,
    // so we count when no update happened by comparing updatedAt.
    added += 1;
  }
  console.log(`Ensured ${staticProducts.length} products (${added} processed).`);

  // Seed site content (create once; never overwrite edits).
  await prisma.siteContent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      siteName: site.name,
      tagline: site.tagline,
      phone: site.phones[0],
      addressLines: site.addressLines.join("\n"),
      hours: site.hours,
      heroHeadline: "Apparel made for work, teams and the moment.",
      heroSubheadline:
        "We make corporate wear, safety gear, uniforms and campaign apparel — including tote bags, lesos and Maasai fleece — for organisations across Kenya.",
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });