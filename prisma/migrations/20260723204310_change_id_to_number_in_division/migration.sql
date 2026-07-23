/*
  Warnings:

  - The primary key for the `Division` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Division` table. All the data in the column will be lost.
  - You are about to drop the column `divisionId` on the `Staff` table. All the data in the column will be lost.
  - Added the required column `number` to the `Division` table without a default value. This is not possible if the table is not empty.
  - Added the required column `divisionNumber` to the `Staff` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Staff" DROP CONSTRAINT "Staff_divisionId_fkey";

-- AlterTable
ALTER TABLE "Division" DROP CONSTRAINT "Division_pkey",
DROP COLUMN "id",
ADD COLUMN     "number" INTEGER NOT NULL,
ADD CONSTRAINT "Division_pkey" PRIMARY KEY ("number");

-- AlterTable
ALTER TABLE "Staff" DROP COLUMN "divisionId",
ADD COLUMN     "divisionNumber" INTEGER NOT NULL,
ALTER COLUMN "role" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_divisionNumber_fkey" FOREIGN KEY ("divisionNumber") REFERENCES "Division"("number") ON DELETE RESTRICT ON UPDATE CASCADE;
