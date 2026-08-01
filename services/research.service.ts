import { prisma } from "@/lib/prisma";
import { CreateResearchInput, UpdateResearchInput } from "@/lib/schemas/research.schema";


export async function getResearches()
{
    return await prisma.research.findMany({
        orderBy: {
            createdAt: "desc"
        }
    });
}

export async function createResearch(research: CreateResearchInput)
{
    return await prisma.research.create({
        data: research
    });
}

export async function deleteResearch(id: number)
{
    return await prisma.research.delete({
        where: { id }
    });
}

export async function updateResearch(id: number, input: UpdateResearchInput)
{
    return await prisma.research.update({
        where: { id },
        data: input
    });
}