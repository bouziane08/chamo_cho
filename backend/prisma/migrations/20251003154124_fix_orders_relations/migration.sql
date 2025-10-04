/*
  Warnings:

  - You are about to drop the column `orderId` on the `Shipping` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `ShippingMethod` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[shippingId]` on the table `Order` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[productId,userId]` on the table `Review` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[phoneNumber]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `BlogPost` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `Notification` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Shipping" DROP CONSTRAINT "Shipping_orderId_fkey";

-- DropIndex
DROP INDEX "public"."Shipping_orderId_key";

-- AlterTable
ALTER TABLE "public"."BlogPost" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "public"."Notification" ADD COLUMN     "type" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."Order" ADD COLUMN     "shippingId" TEXT,
ADD COLUMN     "shippingMethodId" TEXT;

-- AlterTable
ALTER TABLE "public"."ScheduledJob" ADD COLUMN     "retryCount" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "public"."SearchIndex" ADD COLUMN     "language" TEXT;

-- AlterTable
ALTER TABLE "public"."Shipping" DROP COLUMN "orderId",
ADD COLUMN     "trackingNumber" TEXT;

-- AlterTable
ALTER TABLE "public"."ShippingMethod" DROP COLUMN "createdAt";

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "phoneNumber" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Order_shippingId_key" ON "public"."Order"("shippingId");

-- CreateIndex
CREATE UNIQUE INDEX "Review_productId_userId_key" ON "public"."Review"("productId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "User_phoneNumber_key" ON "public"."User"("phoneNumber");

-- AddForeignKey
ALTER TABLE "public"."Order" ADD CONSTRAINT "Order_shippingId_fkey" FOREIGN KEY ("shippingId") REFERENCES "public"."Shipping"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Order" ADD CONSTRAINT "Order_shippingMethodId_fkey" FOREIGN KEY ("shippingMethodId") REFERENCES "public"."ShippingMethod"("id") ON DELETE SET NULL ON UPDATE CASCADE;
