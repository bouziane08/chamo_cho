/*
  Warnings:

  - You are about to drop the column `stock` on the `Inventory` table. All the data in the column will be lost.
  - You are about to drop the column `stock` on the `Product` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."Order_shippingId_key";

-- AlterTable
ALTER TABLE "public"."Inventory" DROP COLUMN "stock";

-- AlterTable
ALTER TABLE "public"."Product" DROP COLUMN "stock";
