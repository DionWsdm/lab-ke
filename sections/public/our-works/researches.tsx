import { getResearches } from "@/services/research.service";

export default async function Researches({ isAdmin }: { isAdmin: boolean })
{
    const researches = await getResearches();

    if (!researches.length)
        return (
            <div className="flex flex-col gap-12 w-full">
                { !isAdmin ? 
                    <div className="flex flex-col w-full">
                        <p className="text-3xl text-base-primary font-bold">researches</p>
                        <p>Currently, there are no researches to show.</p>
                    </div> : <></>
                }
                <p>Currently, there are no researches to show.</p>
            </div>
        );
    
    return (
        <div className="flex flex-col gap-12 w-full">
            { !isAdmin ? 
                <div className="flex flex-col w-full">
                    <p className="text-3xl text-base-primary font-bold">Recent researches</p>
                    </div> : <></>
            }
            {/* <PaginatedResearch isAdmin={isAdmin} researches={researches}/>     */}
        </div>
    );
}