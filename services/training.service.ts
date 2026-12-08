import { getTrainingRegistrationPeriod } from "@/lib/registration-period";
import { publicTrainingSelect } from "@/lib/training-public";
import { prisma } from "@/lib/prisma";
import { trainingLinksSchema } from "@/lib/schemas/training-links.schema";

export async function getTrainings()
{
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
        ...getTrainingRegistrationPeriod(t.programs),
        location: t.location,
        priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
        priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
        totalRegistrants: t._count.regisration,
        pendingRegistrants: t.regisration.length,
      };
    });
    
    return result;
}

export async function getTrainingById(id: string)
{
    const training = await prisma.training.findUniqueOrThrow({
      where: { id },
      select: publicTrainingSelect,
    });
    
    const allPrices = training.programs.map((p) => p.price);

    return {
      ...training,
      ...getTrainingRegistrationPeriod(training.programs),
      priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
      priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
    };
}

export async function GetTrainingByIdAdmin(id: string)
{
    const training = await prisma.training.findUniqueOrThrow({
      where: { id },
      include: {
        programs: { orderBy: { number: "asc" } },
        regisration: {
          orderBy: { createdAt: "desc" },
          include: {
            program: true
          }
        },
      },
    });

    const allPrices = [...training.programs.map((m) => m.price)];

    return {
      ...training,
      ...getTrainingRegistrationPeriod(training.programs),
      links: trainingLinksSchema.parse(training.links),
      priceFrom: allPrices.length > 0 ? Math.min(...allPrices) : 0,
      priceTo: allPrices.length > 0 ? Math.max(...allPrices) : 0,
    };
}