BEGIN;

-- Preserve the existing registration window for every existing program.
ALTER TABLE "Program" ADD COLUMN "regisStartDate" TIMESTAMP(3), ADD COLUMN "regisEndDate" TIMESTAMP(3);
UPDATE "Program" AS p SET "regisStartDate" = t."regisStartDate", "regisEndDate" = t."regisEndDate" FROM "Training" AS t WHERE p."trainingId" = t."id";
ALTER TABLE "Program" ALTER COLUMN "regisStartDate" SET NOT NULL, ALTER COLUMN "regisEndDate" SET NOT NULL;
ALTER TABLE "Program" ADD CONSTRAINT "Program_registration_dates_check" CHECK ("regisEndDate" > "regisStartDate");
ALTER TABLE "Training" DROP COLUMN "regisStartDate", DROP COLUMN "regisEndDate";

COMMIT;
