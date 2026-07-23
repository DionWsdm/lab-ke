/*
  Warnings:

  - Added the required column `location` to the `Achievement` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Achievement" ADD COLUMN     "location" TEXT NOT NULL;
