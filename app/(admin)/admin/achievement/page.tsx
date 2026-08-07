import CreateAchievementDialog from "@/components/dialogs/create-achievement-dialog";
import Achievements from "@/sections/public/who-are-we/achievements";


export default function AchievementAdmin()
{
    return (
        <div className="flex flex-col gap-5 w-7xl min-h-screen mx-auto px-6 py-12">
            <p className="text-h4 lg:text-h3 font-bold">Manage Achievements</p>
            <CreateAchievementDialog />
            <Achievements isAdmin />
        </div>
    );
}