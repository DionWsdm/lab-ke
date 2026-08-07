import Researches from "@/sections/public/our-works/researches";
import CreateResearchDialog from "@/components/dialogs/create-research-dialog";


export default function Research()
{
    return (
            <div className="flex flex-col gap-5 w-xs lg:w-5xl xl:w-7xl min-h-screen mx-auto px-6 py-12">
                <p className="text-h4 lg:text-h3 font-bold">Manage Articles</p>
                <CreateResearchDialog />
                <Researches isAdmin />
            </div>
        )
}