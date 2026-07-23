import { prisma } from "@/lib/prisma";
import { CreateFunFactInput, updateFunFactInput } from "@/lib/schemas/funfact.schema";

export async function getFunFacts()
{
    return await prisma.funfact.findMany({
        orderBy: { 
            id: "desc" 
        },
    });
}

export async function createFunFact(funfact: CreateFunFactInput)
{
    return await prisma.funfact.create({
        data: funfact
    })
}

export async function deleteFunFact(id: number)
{
    console.log("id: "+id)
    return await prisma.funfact.delete({
        where: { id }
    });
}

export async function updateFunFact(id: number, input: updateFunFactInput)
{
    return await prisma.funfact.update({
        where: { id },
        data: input
    })
}