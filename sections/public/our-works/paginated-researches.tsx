"use client";
import type { Research } from "@/interfaces/interface";
import { useState } from "react";
import PaginationComp from "@/components/pagination";
import { getDateString } from "@/utils/util";

function Research({ research, isAdmin }: { research: Research, isAdmin: boolean })
{
    const { id, title, journal, doi, createdAt } = research;

    return (
        <div className="flex gap-5">
            <p>{getDateString(createdAt)}</p>
            <p>{title}</p>
            <p>{journal}</p>
            <p>{doi}</p>
        </div>
    );
}

function Researches({ researches, isAdmin }: { researches: Research[], isAdmin: boolean })
{
    return (
        <div className="flex flex-col">
            <div className="flex gap-5 ">
                <p>Publication Date</p>
                <p>Title</p>
                <p>Journal</p>
                <p>DOI</p>
            </div>
            {
                researches.map((research) => <Research research={research} isAdmin={isAdmin} />)
            }
        </div>
    );
}

export default function PaginatedResearch({ isAdmin = false, researches } : { isAdmin?: boolean, researches: Research[] })
{
    const [page, setPage] = useState(1)
    
    return (
        <div className="flex flex-col gap-5 lg:gap-10 w-full">
            <Researches researches={researches.slice((page-1)*10, page*10)} isAdmin={isAdmin} />
            <PaginationComp totalItems={researches.length} itemPerPage={10} currentPage={page} setPage={setPage} />
        </div>
    );
}