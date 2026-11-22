import { validateDateRange } from "@/lib/wib-date";
// app/api/admin/training/[trainingId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@/app/generated/prisma/internal/prismaNamespace";
import { deleteManyFromCloud } from "@/lib/cloudinary";
import { updateTrainingSchema } from "@/lib/schemas/training.schema";
import { ZodError } from "zod";
import { after } from "next/server";

export const maxDuration = 120;

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {

    const { trainingId } = await params;

    const training = await prisma.training.findUniqueOrThrow({
      where: { id: trainingId },
      include: {
        programs: { orderBy: { number: "asc" } },
        regisration: {
          orderBy: { createdAt: "desc" },
          include: {
            program: true
          }
        },
      },
    });

    const allPrices = [...training.programs.map((m) => m.price)]

    return NextResponse.json({
      ...training,
      priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
      priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
    });

  } catch (error) {
    console.log(error);

    if (error instanceof PrismaClientKnownRequestError)
      if (error.code === "P2025")
        return NextResponse.json({ error: "Training not found" }, { status: 404 });

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }>}
) {
  try {
    const { trainingId } = await params;
    const body = await req.json();
    const parsed = updateTrainingSchema.parse(body);

    await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT "id" FROM "Training" WHERE "id" = ${trainingId}::uuid FOR UPDATE`;
      const current = await tx.training.findUniqueOrThrow({ where: { id: trainingId } });
      const dateError = validateDateRange(parsed.regisStartDate ?? current.regisStartDate, parsed.regisEndDate ?? current.regisEndDate);
      if (dateError) throw new ZodError([{ code: "custom", path: ["regisEndDate"], message: dateError }]);
      await tx.training.update({ where: { id: trainingId }, data: parsed });
    });

    return new NextResponse(null, { status: 204 });

  } catch (error) {
    console.log(error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    if (error instanceof PrismaClientKnownRequestError)
      if (error.code === "P2025")
        return NextResponse.json({ error: "Training not found" }, { status: 404 });

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;

    const training = await prisma.training.delete({
      where: { id: trainingId },
      include: {
        regisration: {
          select: {
            ktmUrl: true,
            paymentProofUrl: true,
          }
        }
      }
    });

    after(async () => {
      try {
        await deleteManyFromCloud(training.regisration.flatMap((registration) => [registration.ktmUrl, registration.paymentProofUrl]));
      } catch (error) {
        console.error("Failed to delete cloud files:", error);
      }
    });

    return new NextResponse(null, { status: 204 });

  } catch (error) {
    console.log(error);

    if (error instanceof PrismaClientKnownRequestError)
      if (error.code === "P2025")
        return NextResponse.json({ error: "Training not found" }, { status: 404 });

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}