import { prisma } from "@/lib/prisma";
import { createTrainingSchema } from "@/lib/schemas/training.schema";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createTrainingSchema.parse(body);

    const training = await prisma.training.create({
      data: {
        title: parsed.title,
        price: parsed.price,
        startDate: new Date(parsed.startDate),
        eventDuration: parsed.eventDuration,
        regisStartDate: new Date(parsed.regisStartDate),
        regisDuration: parsed.regisDuration,
      },
    });

    return NextResponse.json({ data: training }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    console.error("[POST /api/training]", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}