-- CreateEnum
CREATE TYPE "PropertyType" AS ENUM ('Residential', 'Commercial');

-- CreateTable
CREATE TABLE "Property" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "valuation_amount" DECIMAL(65,30) NOT NULL,
    "property_type" "PropertyType" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Property_pkey" PRIMARY KEY ("id")
);
