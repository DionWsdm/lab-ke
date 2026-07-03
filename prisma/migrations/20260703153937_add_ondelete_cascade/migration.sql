-- DropForeignKey
ALTER TABLE "Program" DROP CONSTRAINT "Program_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "Registration" DROP CONSTRAINT "Registration_programNumber_trainingId_fkey";

-- DropForeignKey
ALTER TABLE "Registration" DROP CONSTRAINT "Registration_trainingId_fkey";

-- AddForeignKey
ALTER TABLE "Program" ADD CONSTRAINT "Program_trainingId_fkey" FOREIGN KEY ("trainingId") REFERENCES "Training"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_programNumber_trainingId_fkey" FOREIGN KEY ("programNumber", "trainingId") REFERENCES "Program"("number", "trainingId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_trainingId_fkey" FOREIGN KEY ("trainingId") REFERENCES "Training"("id") ON DELETE CASCADE ON UPDATE CASCADE;
