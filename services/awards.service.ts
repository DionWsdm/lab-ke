import { Award } from "@/interfaces/interface";
import { prisma } from "@/lib/prisma";
import { CreateFunFactInput, updateFunFactInput } from "@/lib/schemas/funfact.schema";

export async function getAwards(number: number, achievementId: number)
{
    return await prisma.award.findMany({
        where: { number, achievementId },
        orderBy: { 
            number: "asc"
        },
    });
}

export async function createAwards(awards: Award[])
{
    return await prisma.award.createMany({
        data: awards
    })
}

export async function deleteAward(number: number, achievementId: number,)
{
    return await prisma.award.delete({
        where: { 
            number_achievementId: { number, achievementId }
        }
    });
}

export async function updateAward(number: number, achievementId: number, title: string)
{
    return await prisma.award.update({
        where: { 
            number_achievementId: { number, achievementId } 
        },
        data: { title }
    })
}