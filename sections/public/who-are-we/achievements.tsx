import type { Award } from "@/interfaces/interface";
import { Card } from "@/components/ui/card";
import type { Achievement } from "@/interfaces/interface";
import { prisma } from "@/lib/prisma";
import { MapPin } from "lucide-react";
import { Dot } from "lucide-react";
import EditAchievementDialog from "@/components/dialogs/edit-achievement-dialog";
import DeleteAchievementDialog from "@/components/dialogs/delete-achievement-dialog";

function Award({ award }: { award: string })
{
    return (
        <div className="flex items-center text-base-primary/60">
            <Dot className="size-5"/>
            <p className="text-b3">{award}</p>
        </div>
    );
}

function CurrentAchievement({ achievement, isAdmin }: { achievement: Achievement, isAdmin: boolean })
{
    const { title, location, desc, firstAward, secondAward, thirdAward, fourthAward, year, secondTitle } = achievement;
    const awards = [firstAward || "", secondAward || "", thirdAward || "", fourthAward || ""];

    return (
        <Card className="flex flex-col gap-5 border-t-6 border-r border-l border-b border-base-primary p-8 w-160">
                <div className="flex flex-row gap-3 items-center">
                    <p className="px-3 py-1 bg-base-primary rounded-full text-white font-bold">CURRENT ACHIEVEMENT</p>
                    <p className="text-base-primary font-bold">ENERGY CONVERSION LAB {year}</p>
                </div>
                <div className="flex flex-row text-text-primary items-center gap-1">
                    <MapPin className="size-4"/>
                    <p className="text-b3">{location}</p>
                </div>
                <p className="text-h3 font-bold">{title}</p>
                <p className="text-2xl font-semibold text-base-primary">{secondTitle}</p>
                { awards ? 
                    <div className="flex flex-wrap gap-3 text-b3 ">
                        {awards.map((award, index) => award.length ? <Award award={award} key={index} /> : <></>)}
                    </div> : <></>
                }
                <p className="text-text-primary text-b4">{desc}</p>
                { isAdmin ? 
                    <div className="flex gap-2 w-full">
                        <EditAchievementDialog achievement={achievement}/>
                        <DeleteAchievementDialog achievementId={achievement.id} achievementTitle={achievement.title}/>
                    </div> : <></>
                }
        </Card>
    );
}

function Achievement({ achievement, isAdmin }: { achievement: Achievement, isAdmin: boolean })
{
    const { title, location, desc, firstAward, secondAward, thirdAward, fourthAward, year, secondTitle } = achievement;
    const awards = [firstAward || "", secondAward || "", thirdAward || "", fourthAward || ""];

    return (
        <Card className="border border-base-primary flex flex-col p-8 w-150">
            <div className="flex justify-between text-b5 font-bold">
                <p className="text-base-primary">ENERGY CONVERSION LAB {year}</p>
                <p className="text-text-primary">{location}</p>
            </div>
            <p className="text-2xl font-bold">{title}</p>
            <p className="text-b3 font-semibold text-base-primary">{secondTitle}</p>
            { awards ? 
                <div className="flex flex-wrap gap-3 text-b3 ">
                    {awards.map((award, index) => award.length ? <Award award={award} key={index} /> : <></>)}
                </div> : <></>
            }
            { isAdmin ? 
                <div className="flex gap-2">
                    <EditAchievementDialog achievement={achievement}/>
                    <DeleteAchievementDialog achievementId={achievement.id} achievementTitle={achievement.title}/>
                </div> : <></>
            }
        </Card>
    );
}

export default async function Achievements({ isAdmin = false } : { isAdmin?: boolean })
{
    const achievements = await prisma.achievement.findMany({
        orderBy: {
            year: "desc"
        },
    });

    if (!achievements.length)
        return (
            <div className="flex flex-col gap-12 w-full">
                { !isAdmin ? 
                    <div className="flex flex-col w-full">
                        <p className="text-3xl text-base-primary font-bold">Achievements</p>
                        <p className="text-text-primary text-b3">A legacy of excellence in maritime robotics</p>
                        <p>Currently, there are no achievements to show.</p>
                    </div> : <></>
                }
                <p>Currently, there are no achievements to show.</p>
            </div>
        );

    return (
        <div className="flex flex-col gap-12 w-full">
            { !isAdmin ? 
                <div className="flex flex-col w-full">
                    <p className="text-3xl text-base-primary font-bold">Achievements</p>
                    <p className="text-text-primary text-b3">A legacy of excellence in maritime robotics</p>
                </div> : <></>
            }
            <div className="flex flex-row gap-5 w-full">
                <CurrentAchievement isAdmin={isAdmin} achievement={achievements[0]}/>
                <div className="flex flex-col gap-5">
                    {achievements.slice(1).map((achievement, index) => <Achievement isAdmin={isAdmin} achievement={achievement} key={index}/>)}
                </div>
            </div>
        </div>
    );
}