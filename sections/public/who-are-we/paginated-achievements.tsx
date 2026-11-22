"use client";
import { MapPin } from "lucide-react";
import { Dot } from "lucide-react";
import EditAchievementDialog from "@/components/dialogs/edit-achievement-dialog";
import DeleteAchievementDialog from "@/components/dialogs/delete-achievement-dialog";
import type { Award } from "@/interfaces/interface";
import { Card } from "@/components/ui/card";
import type { Achievement } from "@/interfaces/interface";
import { paginationRange } from "@/lib/pagination-range";
import { useState } from "react";
import PaginationComp from "@/components/pagination";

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
        <Card className="flex flex-col gap-3 lg:gap-5 border-t-6 border-r border-l border-b border-base-primary p-8 w-full lg:w-160">
                <div className="flex flex-row gap-3 items-center text-b5 md:text-b4">
                    <p className="px-3 py-1 bg-base-primary rounded-full text-white font-bold">CURRENT ACHIEVEMENT</p>
                    <p className="text-base-primary font-bold">ENERGY CONVERSION LAB {year}</p>
                </div>
                <div className="flex flex-row text-text-primary items-center gap-1">
                    <MapPin className="size-4"/>
                    <p className="text-b5 md:text-b3">{location}</p>
                </div>
                <p className="text-h4 xl:text-h3 font-bold">{title}</p>
                <p className="text-h5 font-semibold text-base-primary">{secondTitle}</p>
                { awards ? 
                    <div className="flex flex-wrap gap-3 text-b3 ">
                        {awards.map((award, index) => award.length ? <Award award={award} key={index} /> : <></>)}
                    </div> : <></>
                }
                <p className="text-text-primary text-b5 md:text-b4">{desc}</p>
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
    const { title, location, firstAward, secondAward, thirdAward, fourthAward, year, secondTitle } = achievement;
    const awards = [firstAward || "", secondAward || "", thirdAward || "", fourthAward || ""];

    return (
        <Card className="border border-base-primary flex flex-col p-8 w-full lg:w-150">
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

function FirstPage({ isAdmin, achievements } : { isAdmin: boolean, achievements: Achievement[]})
{
    return (
        <div className="flex flex-col items-center lg:flex-row gap-5 w-full">
            <CurrentAchievement isAdmin={isAdmin} achievement={achievements[0]}/>
            <div className="flex flex-col gap-5">
                {achievements.slice(1).map((achievement, index) => <Achievement isAdmin={isAdmin} achievement={achievement} key={index}/>)}
            </div>
        </div>
    );
}

function NonFirstPage({ isAdmin, achievements } : { isAdmin: boolean, achievements: Achievement[]})
{
    return (
        <div className="flex flex-row gap-5 w-full">
            {achievements.map((achievement, index) => <Achievement isAdmin={isAdmin} achievement={achievement} key={index}/>)}
        </div>
    );
}

export default function PaginatedAchievement({ isAdmin, achievements } : { isAdmin: boolean, achievements: Achievement[] })
{
    const [page, setPage] = useState(1)
    const range = paginationRange(achievements.length, 3, page);
    if (!achievements.length) return <p>Tidak ada data untuk ditampilkan.</p>;
    const visible = achievements.slice(range.start, range.end);
    const AchievementContent = range.currentPage === 1 ? <FirstPage achievements={visible} isAdmin={isAdmin} /> : <NonFirstPage achievements={visible} isAdmin={isAdmin} />;
    
    return (
        <div className="flex flex-col gap-5 lg:gap-10 w-full">
            {AchievementContent}
            <PaginationComp totalItems={achievements.length} itemPerPage={3} currentPage={range.currentPage} setPage={setPage}/>
        </div>
    );
}