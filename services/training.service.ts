import { prisma } from "@/lib/prisma";

export async function getTrainings()
{
    return await prisma.training.findMany();
}