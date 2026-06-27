import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const trainings = await prisma.training.findMany({
      orderBy: { startDate: "desc" },
    });

    return NextResponse.json({ data: trainings }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/training]", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

