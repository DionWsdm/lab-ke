// app/api/admin/training/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createTrainingSchema } from "@/lib/schemas/training.schema";
import { ZodError } from "zod";

export async function GET() {
  try {
    const trainings = await prisma.training.findMany({
      include: {
        programs: true,
        _count: { select: { regisration: true } },
        regisration: {
          where: { isVerified: "PENDING" },
          select: { email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const result = trainings.map((t) => {
      const allPrices = [
        ...t.programs.map((m) => m.price),
      ];
      
      return {
        id: t.id,
        title: t.title,
        regisStartDate: t.regisStartDate,
        regisEndDate: t.regisEndDate,
        location: t.location,
        priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
        priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
        totalRegistrants: t._count.regisration,
        pendingRegistrants: t.regisration.length,
      };
    });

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
        location: parsed.location ? parsed.location : "Online",
        regisStartDate: new Date(parsed.regisStartDate),
        regisEndDate: parsed.regisEndDate,
        description: parsed.description,
        benefits: parsed.benefits,
        links: parsed.links ?? [],
        contactPerson: parsed.contactPerson,
        registReceivedSubject: parsed.registReceivedSubject?.trim() || null,
        registReceivedBody: parsed.registReceivedBody?.trim() || null,
        registVerifiedSubject: parsed.registVerifiedSubject?.trim() || null,
        registVerifiedBody: parsed.registVerifiedBody?.trim() || null,
        registRejectedSubject: parsed.registRejectedSubject?.trim() || null,
        registRejectedBody: parsed.registRejectedBody?.trim() || null,
      },
    });

    return NextResponse.json({ data: training }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/training]", error);
    
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
