/*
  Warnings:

  - You are about to drop the column `moduleNumber` on the `Registration` table. All the data in the column will be lost.
  - You are about to drop the column `packageNumber` on the `Registration` table. All the data in the column will be lost.
  - You are about to drop the `Module` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Package` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `programNumber` to the `Registration` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Module" DROP CONSTRAINT "Module_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "Package" DROP CONSTRAINT "Package_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "Registration" DROP CONSTRAINT "Registration_moduleNumber_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "Registration" DROP CONSTRAINT "Registration_packageNumber_trainingId_fkey";

-- AlterTable
ALTER TABLE "Registration" DROP COLUMN "moduleNumber",
DROP COLUMN "packageNumber",
ADD COLUMN     "programNumber" INTEGER NOT NULL;

-- DropTable
DROP TABLE "Module";

-- DropTable
DROP TABLE "Package";

-- CreateTable
CREATE TABLE "Program" (
    "number" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "trainingId" UUID NOT NULL,
    "price" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "groupUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Program_pkey" PRIMARY KEY ("number","trainingId")
);

-- AddForeignKey
ALTER TABLE "Program" ADD CONSTRAINT "Program_trainingId_fkey" FOREIGN KEY ("trainingId") REFERENCES "Training"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_programNumber_trainingId_fkey" FOREIGN KEY ("programNumber", "trainingId") REFERENCES "Program"("number", "trainingId") ON DELETE RESTRICT ON UPDATE CASCADE;
