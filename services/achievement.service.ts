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
        data: {
            title: achievement.title,
            secondTitle: achievement.secondTitle,
            desc: achievement.desc,
            year: achievement.year,
            location: achievement.location,
        }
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
        data: {
            title: input.title,
            secondTitle: input.secondTitle,
            desc: input.desc,
        },
    })
}