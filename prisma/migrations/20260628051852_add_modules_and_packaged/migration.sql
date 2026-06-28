/*
  Warnings:

  - You are about to drop the column `price` on the `Training` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Training" DROP COLUMN "price";

-- CreateTable
CREATE TABLE "Module" (
    "title" TEXT NOT NULL,
    "trainingId" UUID NOT NULL,
    "price" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Module_pkey" PRIMARY KEY ("title","trainingId")
);

-- CreateTable
CREATE TABLE "Package" (
    "title" TEXT NOT NULL,
    "trainingId" UUID NOT NULL,
    "price" INTEGER NOT NULL,

    CONSTRAINT "Package_pkey" PRIMARY KEY ("title","trainingId")
);

-- AddForeignKey
ALTER TABLE "Module" ADD CONSTRAINT "Module_trainingId_fkey" FOREIGN KEY ("trainingId") REFERENCES "Training"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Package" ADD CONSTRAINT "Package_trainingId_fkey" FOREIGN KEY ("trainingId") REFERENCES "Training"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
