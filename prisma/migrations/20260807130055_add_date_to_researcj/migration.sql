/*
  Warnings:

  - Added the required column `date` to the `Research` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Research" ADD COLUMN     "date" TIMESTAMP(3) NOT NULL;
