import { Card } from "@/components/ui/card";
import type { Achievement } from "@/interfaces/interface";
import { MapPin } from "lucide-react";
import { Dot } from "lucide-react";

function Award({ award }: { award: string })
{
    return (
        <div className="flex items-center text-base-primary/60">
            <Dot className="size-5"/>
            <p className="text-b3">{award}</p>
        </div>
    );
}

function CurrentAchievement({ achievement }: { achievement: Achievement })
{
    const { title, secondTitle, location, desc, awards, year } = achievement;

    return (
        <Card className="flex flex-col gap-5 border-t-6 border-r border-l border-b border-base-primary p-8 w-160">
                <div className="flex flex-row gap-3 items-center">
                    <p className="px-3 py-1 bg-base-primary rounded-full text-white font-bold">CURRENT ACHIEVEMENT</p>
                    <p className="text-base-primary font-bold">ENERGY CONVERSION LAB {year}</p>
                </div>
                <div className="flex flex-row text-text-primary items-center gap-1">
                    <MapPin className="size-4"/>
                    <p className="text-b5">{location}</p>
                </div>
                <p className="text-h3 font-bold">{title}</p>
                <p className="text-2xl font-semibold text-base-primary">{secondTitle}</p>
                <div className="flex flex-wrap gap-3 text-b3 ">
                    {awards.map((award) => <Award award={award} />)}
                </div>
        </Card>
    );
}

function Achievement({ achievement }: { achievement: Achievement })
{
    const { title, location, desc, awards, year, secondTitle } = achievement;

    return (
        <Card className="border border-base-primary flex flex-col p-8 w-150">
            <div className="flex justify-between text-b5 font-bold">
                <p className="text-base-primary">ENERGY CONVERSION LAB {year}</p>
                <p className="text-text-primary">{location}</p>
            </div>
            <p className="text-2xl font-bold">{title}</p>
            <p className="text-b3 font-semibold text-base-primary">{secondTitle}</p>
            <div className="flex flex-wrap gap-3 text-b3 ">
                {awards.map((award) => <Award award={award} />)}
            </div>
        </Card>
    );
}

export default function Achievements()
{
    const currentAchievement: Achievement = {
        title: "2nd Place Autonomy Challenge",
        location: "Bandung, Jawa Barat",
        awards: ["Best Presentation", "3rd Place Technical Design Report", "Best Team" ,"Best Technical Implementation"],
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        year: 2025,
        secondTitle: "6th Place Overall Design Documentation",
    };

    const achievements: Achievement[] = [
        {
            title: "2nd Place Autonomy Challenge",
            location: "Bandung, Jawa Barat",
            awards: ["Best Presentation", "3rd Place Technical Design Report"],
            desc: "",
            year: 2024,
            secondTitle: "6th Place Overall Design Documentation",
        },
        {
            title: "2nd Place Autonomy Challenge",
            location: "Bandung, Jawa Barat",
            awards: ["Best Presentation", "3rd Place Technical Design Report"],
            desc: "",
            year: 2023,
            secondTitle: "",
        },
        // {
        //     title: "2nd Place Autonomy Challenge",
        //     location: "Bandung, Jawa Barat",
        //     awards: ["Best Presentation", "3rd Place Technical Design Report"],
        //     desc: "",
        //     year: 2025,
        // },
    ];

    return (
        <div className="flex flex-col gap-12 w-full">
            <div className="flex flex-col w-full">
                <p className="text-3xl text-base-primary font-bold">Achievements</p>
                <p className="text-text-primary text-b3">A legacy of excellence in maritime robotics</p>
            </div>
            <div className="flex flex-row gap-5 w-full">
                <CurrentAchievement achievement={currentAchievement}/>
                <div className="flex flex-col gap-5">
                    {achievements.map((achievement, index) => <Achievement achievement={achievement} key={index}/>)}
                </div>
            </div>
        </div>
    );
}