-- CreateTable
CREATE TABLE "CareersContent" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "intro" TEXT NOT NULL DEFAULT 'We are a growing apparel workshop on Kilome Road, Nairobi. If you can cut, stitch, print, organise or sell, we would like to hear from you.',
    "emptyTitle" TEXT NOT NULL DEFAULT 'No open roles right now.',
    "emptyMessage" TEXT NOT NULL DEFAULT 'We are not hiring at the moment, but we are always glad to meet good people. Send us a short message on WhatsApp and we will keep your details on file for the next intake.',
    "artworkUrl" TEXT,
    "artworkAlt" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CareersContent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CareerOpening" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "employmentType" TEXT NOT NULL DEFAULT 'Full-time',
    "location" TEXT NOT NULL DEFAULT 'Nairobi workshop',
    "description" TEXT NOT NULL,
    "artworkUrl" TEXT,
    "artworkAlt" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CareerOpening_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CareerOpening_published_sortOrder_idx" ON "CareerOpening"("published", "sortOrder");
