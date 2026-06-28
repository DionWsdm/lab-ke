/*
  Warnings:

  - Added the required column `groupUrl` to the `Module` table without a default value. This is not possible if the table is not empty.
  - Added the required column `groupUrl` to the `Package` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Module" ADD COLUMN     "groupUrl" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Package" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "groupUrl" TEXT NOT NULL;
