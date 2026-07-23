/*
  Warnings:

  - You are about to drop the column `division` on the `Staff` table. All the data in the column will be lost.
  - Added the required column `divisionId` to the `Staff` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Staff" DROP COLUMN "division",
ADD COLUMN     "divisionId" INTEGER NOT NULL;

-- DropEnum
DROP TYPE "Division";

-- CreateTable
CREATE TABLE "Division" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,

    CONSTRAINT "Division_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Division_title_key" ON "Division"("title");

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_divisionId_fkey" FOREIGN KEY ("divisionId") REFERENCES "Division"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
