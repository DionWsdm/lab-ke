/*
  Warnings:

  - You are about to drop the `RegistrationModule` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `RegistrationPackage` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "RegistrationModule" DROP CONSTRAINT "RegistrationModule_email_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "RegistrationModule" DROP CONSTRAINT "RegistrationModule_moduleNumber_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "RegistrationPackage" DROP CONSTRAINT "RegistrationPackage_email_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "RegistrationPackage" DROP CONSTRAINT "RegistrationPackage_packageNumber_trainingId_fkey";

-- AlterTable
ALTER TABLE "Registration" ADD COLUMN     "moduleNumber" INTEGER,
ADD COLUMN     "packageNumber" INTEGER;

-- DropTable
DROP TABLE "RegistrationModule";

-- DropTable
DROP TABLE "RegistrationPackage";

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_moduleNumber_trainingId_fkey" FOREIGN KEY ("moduleNumber", "trainingId") REFERENCES "Module"("number", "trainingId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_packageNumber_trainingId_fkey" FOREIGN KEY ("packageNumber", "trainingId") REFERENCES "Package"("number", "trainingId") ON DELETE RESTRICT ON UPDATE CASCADE;
