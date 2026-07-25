import { prisma } from "@/lib/prisma";
import { CreateDivisionInput, updateDivisionInput } from "@/lib/schemas/division.schema";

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
        where: { id },
        include: {
            staffs: true
        }
    });
}

export async function updateDivision(id: number, input: updateDivisionInput)
{
    return await prisma.division.update({
        where: { id },
        data: input
    })
}