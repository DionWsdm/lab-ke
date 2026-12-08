import { getTrainingRegistrationPeriod } from "@/lib/registration-period";
// app/api/training/route.ts
import { NextResponse } from "next/server";
import { publicTrainingSelect } from "@/lib/training-public";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const trainings = await prisma.training.findMany({
      select: publicTrainingSelect,
      orderBy: { createdAt: "desc" },
    });

    const result = trainings.map((t) => {
      const allPrices = t.programs.map((m) => m.price);

      return {
        id: t.id,
        title: t.title,
        ...getTrainingRegistrationPeriod(t.programs),
        location: t.location,
        priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
        priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
        description: t.description,
        benefits: t.benefits,
        contactPerson: t.contactPerson,
        programs: t.programs
      };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
