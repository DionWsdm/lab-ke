// app/api/admin/training/[trainingId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@/app/generated/prisma/internal/prismaNamespace";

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

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;

    await prisma.training.delete({
      where: { id: trainingId }
    })
    
    return new NextResponse(null, { status: 204 });
    
  } catch (error) {
    console.log(error);

    if (error instanceof PrismaClientKnownRequestError)
      if (error.code === "P2025")
        return NextResponse.json({ error: "Training not found" }, { status: 404 });

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}