-- CreateEnum
CREATE TYPE "Division" AS ENUM ('DOSEN', 'TECHNICAL', 'NONTECHNICAL');

-- CreateTable
CREATE TABLE "Staff" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "division" "Division" NOT NULL,
    "linkedin" TEXT NOT NULL,

    CONSTRAINT "Staff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Funfact" (
    "id" SERIAL NOT NULL,
    "desc" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "postUrl" TEXT NOT NULL,

    CONSTRAINT "Funfact_pkey" PRIMARY KEY ("id")
);
