import { prisma } from "@/lib/prisma";
import { listRegistrationSchema } from "@/lib/schemas/registration.schema";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;

    const parsed = listRegistrationSchema.parse({
      trainingId: searchParams.get("trainingId") ?? undefined,
    });

    const registrations = await prisma.registration.findMany({
      where: parsed.trainingId ? { trainingId: parsed.trainingId } : undefined,
      orderBy: { createdAt: "desc" },
      include: { training: true },
    });

    return NextResponse.json({ data: registrations }, { status: 200 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    console.error("[GET /api/registration]", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}