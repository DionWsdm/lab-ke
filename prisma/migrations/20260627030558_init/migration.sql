-- CreateTable
CREATE TABLE "Training" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "eventDuration" SMALLINT NOT NULL,
    "regisStartDate" TIMESTAMP(3) NOT NULL,
    "regisDuration" SMALLINT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Training_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Registration" (
    "trainingId" UUID NOT NULL,
    "email" VARCHAR(200) NOT NULL,
    "phoneNumber" VARCHAR(13) NOT NULL,
    "faculty" VARCHAR(255) NOT NULL,
    "major" VARCHAR(255) NOT NULL,
    "university" VARCHAR(255) NOT NULL,
    "ktmUrl" TEXT NOT NULL,
    "paymentProofUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Registration_pkey" PRIMARY KEY ("email","trainingId")
);

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_trainingId_fkey" FOREIGN KEY ("trainingId") REFERENCES "Training"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
