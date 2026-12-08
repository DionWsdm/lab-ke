import { getTrainingRegistrationPeriod } from "@/lib/registration-period";
import { publicTrainingSelect } from "@/lib/training-public";
import { prisma } from "@/lib/prisma";
import { trainingIdSchema } from "@/lib/schemas/training.schema";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const parsed = trainingIdSchema.parse({ id });

    const training = await prisma.training.findUnique({
      where: { id: parsed.id },
      select: publicTrainingSelect,
    });

    if (!training) {
      return NextResponse.json({ error: "Training not found" }, { status: 404 });
    }

    const allPrices = training.programs.map((p) => p.price);

    return NextResponse.json({
      ...training,
      ...getTrainingRegistrationPeriod(training.programs),
      priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
      priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
    });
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