import { prisma } from "@/lib/prisma";
import PaginatedAchievement from "./paginated-achievements";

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
            <PaginatedAchievement isAdmin={isAdmin} achievements={achievements} />    
        </div>
    );
}