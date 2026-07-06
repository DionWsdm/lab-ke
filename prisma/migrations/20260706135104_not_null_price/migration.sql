/*
  Warnings:

  - Made the column `price` on table `Registration` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Registration" ALTER COLUMN "price" SET NOT NULL;
