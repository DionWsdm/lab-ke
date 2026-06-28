import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createModuleSchema } from "@/lib/schemas/module.schema";
import { ZodError } from "zod";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;

    // Validasi training ada
    const training = await prisma.training.findUnique({
      where: { id: trainingId },
    });
    if (!training) {
      return NextResponse.json({ error: "Training not found" }, { status: 404 });
    }

    // Validasi body
    const body = await req.json();
    const parsed = createModuleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation error", details: parsed.error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    const { title, price, startDate, endDate, groupUrl } = parsed.data;

    // Hitung nomor incremental berikutnya
    const lastProgram = await prisma.program.findFirst({
      where: { trainingId },
      orderBy: { number: "desc" },
      select: { number: true },
    });
    const nextNumber = (lastProgram?.number ?? 0) + 1;

    const program = await prisma.program.create({
      data: {
        number: nextNumber,
        trainingId,
        title,
        price,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        groupUrl,
      },
    });

    return NextResponse.json(program, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
        return NextResponse.json(
          { message: "Validation error", errors: error.flatten().fieldErrors },
          { status: 422 }
        );
    }

    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}