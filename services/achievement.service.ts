import { prisma } from "@/lib/prisma";
import { CreateAchievementInput, updateAchievementInput } from "@/lib/schemas/achievement.schema";

export async function getAchievements()
{
    return await prisma.achievement.findMany({
        orderBy: { 
            id: "desc" 
        },
    });
}

export async function createAchievement(achievement: CreateAchievementInput)
{
    return await prisma.achievement.create({
        data: achievement
    });
}

export async function deleteAchievement(id: number)
{
    console.log("id: "+id)
    return await prisma.achievement.delete({
        where: { id }
    });
}

export async function updateAchievement(id: number, input: updateAchievementInput)
{
    return await prisma.achievement.update({
        where: { id },
        data: input,
    })
}