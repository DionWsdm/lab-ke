import { prisma } from "@/lib/prisma";
import { CreateDivisionInput } from "@/lib/schemas/division.schema";

export async function getDivisions()
{
    return await prisma.division.findMany({
        orderBy: {
            number: "asc"
        },
        include: {
            staffs: true
        }
    });
}

export async function createAward(division: CreateDivisionInput)
{
    return await prisma.division.create({
        data: division
    });
}

export async function deleteAward(number: number)
{
    return await prisma.division.delete({
        where: { number }
    });
}

export async function updateAward(number: number, achievementId: number, title: string)
{
    return await prisma.division.update({
        where: { number },
        data: { title }
    })
}