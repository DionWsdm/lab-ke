/*
  Warnings:

  - Made the column `regisEndDate` on table `Training` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Training" ALTER COLUMN "regisEndDate" SET NOT NULL;
