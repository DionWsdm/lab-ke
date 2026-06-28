/*
  Warnings:

  - You are about to drop the `PackageModule` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `fullName` to the `Registration` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Registration" ADD COLUMN     "fullName" VARCHAR(255) NOT NULL;

-- DropTable
DROP TABLE "PackageModule";
