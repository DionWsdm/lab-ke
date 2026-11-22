import CreateResearchDialog from "@/components/dialogs/create-research-dialog";
import { getResearches } from "@/services/research.service";
import PaginatedResearch from "./paginated-researches";

export default async function Researches({ isAdmin = false }: { isAdmin?: boolean })
{
    const researches = await getResearches();

    if (!researches.length)
        return (
            <div className="flex flex-col gap-12 w-full">
                { !isAdmin ? 
                    <div className="flex flex-col w-full">
                        <p className="text-3xl text-base-primary font-bold">researches</p>
                        <p>Currently, there are no researches to show.</p>
                    </div> : <p>Currently, there are no researches to show.</p>
                }
            </div>
        );
    
    return (
        <div className="flex flex-col gap-12 w-full mb-10">
            { !isAdmin ? 
                <div className="flex flex-col w-full">
                    <p className="text-3xl text-base-primary font-bold">Recent researches</p>
                    </div> : <></>
            }
            <PaginatedResearch isAdmin={isAdmin} researches={researches} key={1}/>    
        </div>
    );
}