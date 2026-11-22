import Researches from "@/sections/public/our-works/researches";
import CreateResearchDialog from "@/components/dialogs/create-research-dialog";


export default function Research()
{
    return (
            <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6">
                <p className="text-h4 lg:text-h3 font-bold">Manage Research</p>
                <CreateResearchDialog />
                <Researches isAdmin />
            </div>
        )
}
