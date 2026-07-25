/*
  Warnings:

  - Added the required column `imageUrl` to the `Staff` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Staff" ADD COLUMN     "imageUrl" TEXT NOT NULL;
