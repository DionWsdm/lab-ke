/*
  Warnings:

  - The primary key for the `Division` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `divisionNumber` on the `Staff` table. All the data in the column will be lost.
  - Added the required column `divisionId` to the `Staff` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Staff" DROP CONSTRAINT "Staff_divisionNumber_fkey";

-- AlterTable
ALTER TABLE "Division" DROP CONSTRAINT "Division_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Division_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Staff" DROP COLUMN "divisionNumber",
ADD COLUMN     "divisionId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_divisionId_fkey" FOREIGN KEY ("divisionId") REFERENCES "Division"("id") ON DELETE CASCADE ON UPDATE CASCADE;
