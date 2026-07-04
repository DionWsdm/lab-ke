-- CreateTable
CREATE TABLE "Gallery" (
    "id" INTEGER NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,

    CONSTRAINT "Gallery_pkey" PRIMARY KEY ("id")
);
