/*
  Warnings:

  - You are about to drop the `Award` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Award" DROP CONSTRAINT "Award_achievementId_fkey";

-- DropForeignKey
ALTER TABLE "Staff" DROP CONSTRAINT "Staff_divisionNumber_fkey";

-- AlterTable
ALTER TABLE "Achievement" ADD COLUMN     "firstAward" TEXT,
ADD COLUMN     "fourthAward" TEXT,
ADD COLUMN     "secondAward" TEXT,
ADD COLUMN     "thirdAward" TEXT;

-- DropTable
DROP TABLE "Award";

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_divisionNumber_fkey" FOREIGN KEY ("divisionNumber") REFERENCES "Division"("number") ON DELETE CASCADE ON UPDATE CASCADE;
