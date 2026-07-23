/*
  Warnings:

  - You are about to alter the column `name` on the `Staff` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(200)`.

*/
-- AlterTable
ALTER TABLE "Staff" ALTER COLUMN "name" SET DATA TYPE VARCHAR(200);

-- CreateTable
CREATE TABLE "Achievement" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "secondTitle" TEXT,
    "desc" TEXT,

    CONSTRAINT "Achievement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Award" (
    "number" SMALLINT NOT NULL,
    "achievementId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,

    CONSTRAINT "Award_pkey" PRIMARY KEY ("number","achievementId")
);

-- AddForeignKey
ALTER TABLE "Award" ADD CONSTRAINT "Award_achievementId_fkey" FOREIGN KEY ("achievementId") REFERENCES "Achievement"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
