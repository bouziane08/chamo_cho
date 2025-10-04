-- CreateEnum
CREATE TYPE "public"."NotificationType" AS ENUM ('GENERAL', 'ALERT', 'PROMOTION', 'MESSAGE');

-- CreateEnum
CREATE TYPE "public"."RelatedEntity" AS ENUM ('ORDER', 'PRODUCT', 'CART', 'OTHER');

-- DropForeignKey
ALTER TABLE "public"."Notification" DROP CONSTRAINT "Notification_userId_fkey";

-- AlterTable
ALTER TABLE "public"."Notification" ADD COLUMN     "archived" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "relatedId" TEXT,
ADD COLUMN     "relatedType" "public"."RelatedEntity",
ADD COLUMN     "title" TEXT NOT NULL DEFAULT 'عام',
ADD COLUMN     "type" "public"."NotificationType" NOT NULL DEFAULT 'GENERAL',
ALTER COLUMN "userId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Notification" ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
