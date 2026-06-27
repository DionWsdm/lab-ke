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
    });

    if (!training) {
      return NextResponse.json({ message: "Training not found" }, { status: 404 });
    }

    return NextResponse.json({ data: training }, { status: 200 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    console.error("[GET /api/training/[id]]", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}