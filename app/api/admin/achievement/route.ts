import { NextRequest, NextResponse } from "next/server";
import { createAchievementSchema } from "@/lib/schemas/achievement.schema";
import { ZodError } from "zod";
import { createAchievement } from "@/services/achievement.service";
import { createAwards } from "@/services/awards.service";
import { Award } from "@/interfaces/interface";

export async function POST(req: NextRequest)
{
    try {
        const body = await req.json();
        const parsed = createAchievementSchema.parse(body);

        const achievement = await createAchievement(parsed);

        const splittedAwards = parsed.awards?.split('~');
        const awards: Award[] = [];

        splittedAwards?.forEach((splittedAward, index) => awards.push({
            number: index+1,
            achievementId: achievement.id,
            title: splittedAward
        }));
        
        await createAwards(awards);
        
        return NextResponse.json(achievement, { status: 201 });
    } catch (error) {
        console.log(error);

        if (error instanceof ZodError)
            return NextResponse.json(
                { message: "Validation error", errors: error.flatten().fieldErrors },
                { status: 422 }
            );

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}