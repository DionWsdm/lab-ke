import { prisma } from "@/lib/prisma";
import { createTrainingSchema } from "@/lib/schemas/training.schema";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

export async function GET() {
  try {
    const trainings = await prisma.training.findMany({
      include: {
        _count: {
          select: { regisration: true }, 
        },
        regisration: {
          where: { isVerified: "PENDING" },
          select: { email: true },        
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const result = trainings.map((t) => ({
      id: t.id,
      title: t.title,
      price: t.price,
      location: t.location,
      startDate: t.startDate,
      eventDuration: t.eventDuration,
      regisStartDate: t.regisStartDate,
      regisDuration: t.regisDuration,
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
      totalRegistrants: t._count.regisration,
      pendingRegistrants: t.regisration.length,
    }));

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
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
        location: parsed.location ? parsed.location : "Online",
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