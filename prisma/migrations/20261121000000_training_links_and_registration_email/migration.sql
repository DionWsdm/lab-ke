ALTER TABLE "Training" ADD COLUMN "links" JSONB NOT NULL DEFAULT '[]';

-- Enforce one registration per training, ignoring email casing and surrounding spaces.
-- Existing conflicting registrations must be resolved before applying this index.
CREATE UNIQUE INDEX "Registration_trainingId_normalized_email_key"
ON "Registration" ("trainingId", lower(btrim("email")));
