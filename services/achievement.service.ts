import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { CreateAchievementInput, updateAchievementInput } from "@/lib/schemas/achievement.schema";

function refreshAchievementPages() {
    revalidatePath("/who-are-we");
    revalidatePath("/admin/achievement");
}

export async function getAchievements()
{
    return await prisma.achievement.findMany({
        orderBy: [{ year: "desc" }, { id: "desc" }],
    });
}

export async function createAchievement(achievement: CreateAchievementInput)
{
    const created = await prisma.achievement.create({
        data: achievement
    });
    refreshAchievementPages();
    return created;
}

export async function deleteAchievement(id: number)
{
    const deleted = await prisma.achievement.delete({
        where: { id }
    });
    refreshAchievementPages();
    return deleted;
}

export async function updateAchievement(id: number, input: updateAchievementInput)
{
    const updated = await prisma.achievement.update({
        where: { id },
        data: input,
    })
    refreshAchievementPages();
    return updated;
}
