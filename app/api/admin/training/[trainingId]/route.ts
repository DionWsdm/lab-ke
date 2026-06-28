// app/api/admin/training/[trainingId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;

    const training = await prisma.training.findUnique({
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

    if (!training) {
      return NextResponse.json({ error: "Training not found" }, { status: 404 });
    }

    const allPrices = [...training.programs.map((m) => m.price)]

    return NextResponse.json({
      ...training,
      priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
      priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}