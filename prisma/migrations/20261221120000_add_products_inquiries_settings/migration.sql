-- CreateTable
CREATE TYPE "ProductCategory" AS ENUM ('corporate', 'safety', 'uniforms', 'political');

CREATE TABLE "Product" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "category" "ProductCategory" NOT NULL,
    "imageUrl" TEXT,
    "imageAlt" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
CREATE INDEX "Product_published_category_sortOrder_idx" ON "Product"("published", "category", "sortOrder");

-- CreateTable
CREATE TABLE "Inquiry" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "county" TEXT,
    "deadline" TIMESTAMP(3),
    "products" JSONB,
    "notes" TEXT,
    "artworkUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Inquiry_status_createdAt_idx" ON "Inquiry"("status", "createdAt");

-- CreateTable
CREATE TABLE "SiteContent" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "siteName" TEXT NOT NULL DEFAULT 'One Stop Garments',
    "tagline" TEXT NOT NULL DEFAULT 'Corporate, safety, uniform and political apparel — made and printed in Nairobi.',
    "phone" TEXT NOT NULL DEFAULT '+254 731 772 399',
    "addressLines" TEXT NOT NULL DEFAULT '2nd Floor, New Meloniah Building
Junction of Kilome Rd & Keekorok Road
Nairobi, Kenya',
    "hours" TEXT NOT NULL DEFAULT 'Monday to Saturday, 8:00am – 6:00pm',
    "heroHeadline" TEXT NOT NULL DEFAULT 'Apparel made for work, teams and the moment.',
    "heroSubheadline" TEXT NOT NULL DEFAULT 'We make corporate wear, safety gear, uniforms and campaign apparel — including tote bags, lesos and Maasai fleece — for organisations across Kenya.',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteContent_pkey" PRIMARY KEY ("id")
);
