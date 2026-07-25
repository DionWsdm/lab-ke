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

export async function createDivision(division: CreateDivisionInput)
{
    return await prisma.division.create({
        data: division
    });
}

export async function deleteDivision(id: number)
{
    return await prisma.division.delete({
        where: { id }
    });
}

export async function updateDivision(id: number, achievementId: number, title: string)
{
    return await prisma.division.update({
        where: { id },
        data: { title }
    })
}