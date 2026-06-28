/*
  Warnings:

  - You are about to drop the column `eventDuration` on the `Training` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `Training` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Training" DROP COLUMN "eventDuration",
DROP COLUMN "startDate";
