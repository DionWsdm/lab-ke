/*
  Warnings:

  - You are about to drop the column `regisDuration` on the `Training` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Training" DROP COLUMN "regisDuration",
ADD COLUMN     "regisEndDate" TIMESTAMP(3);
