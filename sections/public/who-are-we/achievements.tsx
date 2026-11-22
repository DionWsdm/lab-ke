import { connection } from "next/server";
import { getAchievements } from "@/services/achievement.service";
import PaginatedAchievement from "./paginated-achievements";

export default async function Achievements({ isAdmin = false } : { isAdmin?: boolean })
{
    // Read the current database state rather than a build-time snapshot of the profile.
    await connection();
    const achievements = await getAchievements();

    if (!achievements.length)
        return (
            <div className="flex flex-col gap-12 w-full">
                { !isAdmin ? 
                    <div className="flex flex-col w-full">
                        <p className="text-3xl text-base-primary font-bold">Achievements</p>
                        <p className="text-text-primary text-b3">A legacy of excellence in maritime robotics</p>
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
