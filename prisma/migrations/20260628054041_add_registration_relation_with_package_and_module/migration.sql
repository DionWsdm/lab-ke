/*
  Warnings:

  - The primary key for the `Module` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Package` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `number` to the `Module` table without a default value. This is not possible if the table is not empty.
  - Added the required column `number` to the `Package` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Module" DROP CONSTRAINT "Module_pkey",
ADD COLUMN     "number" INTEGER NOT NULL,
ADD CONSTRAINT "Module_pkey" PRIMARY KEY ("number", "trainingId");

-- AlterTable
ALTER TABLE "Package" DROP CONSTRAINT "Package_pkey",
ADD COLUMN     "number" INTEGER NOT NULL,
ADD CONSTRAINT "Package_pkey" PRIMARY KEY ("number", "trainingId");

-- CreateTable
CREATE TABLE "PackageModule" (
    "packageNumber" INTEGER NOT NULL,
    "moduleNumber" INTEGER NOT NULL,

    CONSTRAINT "PackageModule_pkey" PRIMARY KEY ("packageNumber","moduleNumber")
);

-- CreateTable
CREATE TABLE "RegistrationModule" (
    "email" VARCHAR(200) NOT NULL,
    "trainingId" UUID NOT NULL,
    "moduleNumber" INTEGER NOT NULL,

    CONSTRAINT "RegistrationModule_pkey" PRIMARY KEY ("email","trainingId","moduleNumber")
);

-- CreateTable
CREATE TABLE "RegistrationPackage" (
    "email" VARCHAR(200) NOT NULL,
    "trainingId" UUID NOT NULL,
    "packageNumber" INTEGER NOT NULL,

    CONSTRAINT "RegistrationPackage_pkey" PRIMARY KEY ("email","trainingId","packageNumber")
);

-- AddForeignKey
ALTER TABLE "RegistrationModule" ADD CONSTRAINT "RegistrationModule_moduleNumber_trainingId_fkey" FOREIGN KEY ("moduleNumber", "trainingId") REFERENCES "Module"("number", "trainingId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistrationModule" ADD CONSTRAINT "RegistrationModule_email_trainingId_fkey" FOREIGN KEY ("email", "trainingId") REFERENCES "Registration"("email", "trainingId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistrationPackage" ADD CONSTRAINT "RegistrationPackage_packageNumber_trainingId_fkey" FOREIGN KEY ("packageNumber", "trainingId") REFERENCES "Package"("number", "trainingId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistrationPackage" ADD CONSTRAINT "RegistrationPackage_email_trainingId_fkey" FOREIGN KEY ("email", "trainingId") REFERENCES "Registration"("email", "trainingId") ON DELETE RESTRICT ON UPDATE CASCADE;
