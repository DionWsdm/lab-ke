import { prisma } from "@/lib/prisma";


export async function getRegistrationByEmailAndTraining(email: string, trainingId: string)
{
    return await prisma.registration.findUnique({
        where: {
            email_trainingId: { email, trainingId }
        }
    });
}

export async function getRegistrationsByTraining(trainingId: string)
{
    return await prisma.registration.findMany({
        where: { trainingId },
        include: {
            program: true
        }
    });
}