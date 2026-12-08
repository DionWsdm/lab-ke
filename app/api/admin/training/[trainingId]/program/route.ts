import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createModuleSchema } from "@/lib/schemas/module.schema";
import { ZodError } from "zod";
import { PrismaClientKnownRequestError } from "@/app/generated/prisma/internal/prismaNamespace";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;

    await prisma.training.findUniqueOrThrow({
      where: { id: trainingId },
    });

    const body = await req.json();
    const parsed = createModuleSchema.parse(body);

    const { title, price, startDate, endDate, regisStartDate, regisEndDate, groupUrl } = parsed;
    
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
        regisStartDate: new Date(regisStartDate),
        regisEndDate: new Date(regisEndDate),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        groupUrl,
      },
    });

    return NextResponse.json(program, { status: 201 });
  } catch (error) {
    console.error(error);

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