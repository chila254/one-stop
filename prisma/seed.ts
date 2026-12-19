import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";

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
  // Page text row (id = 1). Create it once; never overwrite edits.
  await prisma.careersContent.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  // Seed the first set of roles only when the table is empty.
  const existing = await prisma.careerOpening.count();
  if (existing === 0) {
    await prisma.careerOpening.createMany({ data: roles });
    console.log(`Added ${roles.length} career openings.`);
  } else {
    console.log("Career openings already exist; nothing added.");
  }

  console.log("Careers seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
