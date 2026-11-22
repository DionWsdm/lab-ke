"use client";
import type { Research } from "@/interfaces/interface";
import { paginationRange } from "@/lib/pagination-range";
import { useState } from "react";
import PaginationComp from "@/components/pagination";
import { getDateString } from "@/utils/util";
import DeleteResearchDialog from "@/components/dialogs/delele-research-dialog";
import EditResearchDialog from "@/components/dialogs/edit-research-dialog";

function Research({ research, isAdmin }: { research: Research, isAdmin: boolean })
{
    const { id, title, journal, doi, date } = research;

    return (
        <div className="flex gap-5 py-2 bg-white">
            <p className="w-40 ml-5">{getDateString(date).slice(0, 11)}</p>
            <p className="w-90 font-bold">{title}</p>
            <p className="w-90">{journal}</p>
            <a href={`https://doi.org/${doi}`}><p className="w-20 text-base-primary border-b border-base-primary">{doi}</p></a>
            {
                isAdmin ? 
                <div className="flex w-40 items-center justify-center gap-1">
                    <EditResearchDialog research={research}/>
                    <DeleteResearchDialog researchId={id} researchTitle={title}/>
                </div> : <></>
            }
        </div>
    );
}

function Researches({ researches, isAdmin }: { researches: Research[], isAdmin: boolean })
{
    return (
        <div className="flex flex-col">
            <div className="flex gap-5 bg-base-primary/10 py-3 font-medium border-b-2 border-black">
                <p className="w-40 ml-5">Publication Date</p>
                <p className="w-90">Title</p>
                <p className="w-90">Journal</p>
                <p className="w-20">DOI</p>
            </div>
            {
                researches.map((research, index) => <Research research={research} isAdmin={isAdmin} key={index} />)
            }
        </div>
    );
}

export default function PaginatedResearch({ isAdmin = false, researches } : { isAdmin?: boolean, researches: Research[] })
{
    const [page, setPage] = useState(1)
    const range = paginationRange(researches.length, 10, page);
    
    return (
        <div className="flex flex-col gap-5 lg:gap-10 w-full">
            <Researches researches={researches.slice(range.start, range.end)} isAdmin={isAdmin} />
            <PaginationComp totalItems={researches.length} itemPerPage={10} currentPage={range.currentPage} setPage={setPage} />
        </div>
    );
}