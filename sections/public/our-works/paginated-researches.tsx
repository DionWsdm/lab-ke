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
        <tr className="border-b border-gray-100 bg-white align-top">
            <td className="px-5 py-4 whitespace-nowrap">{getDateString(date).slice(0, 11)}</td>
            <td className="px-5 py-4 break-words font-bold">{title}</td>
            <td className="px-5 py-4 break-words">{journal}</td>
            <td className="px-5 py-4">
                <a href={`https://doi.org/${doi}`} className="break-all text-base-primary underline underline-offset-4">{doi}</a>
            </td>
            {isAdmin && (
                <td className="px-3 py-4">
                    <div className="flex flex-nowrap items-center justify-end gap-2 whitespace-nowrap">
                        <EditResearchDialog research={research}/>
                        <DeleteResearchDialog researchId={id} researchTitle={title}/>
                    </div>
                </td>
            )}
        </tr>
    );
}

function Researches({ researches, isAdmin }: { researches: Research[], isAdmin: boolean })
{
    return (
        <div className="w-full min-w-0 overflow-x-auto rounded-lg border border-gray-200" role="region" aria-label="Daftar research" tabIndex={0}>
            <table className={`w-full table-fixed text-left text-sm ${isAdmin ? "min-w-[900px]" : "min-w-[700px]"}`}>
                <colgroup>
                    <col className="w-40" />
                    <col />
                    <col className="w-[24%]" />
                    <col className="w-[24%]" />
                    {isAdmin && <col className="w-44" />}
                </colgroup>
                <thead className="border-b-2 border-gray-800 bg-base-primary/10">
                    <tr>
                        <th scope="col" className="px-5 py-4 font-semibold">Publication Date</th>
                        <th scope="col" className="px-5 py-4 font-semibold">Title</th>
                        <th scope="col" className="px-5 py-4 font-semibold">Journal</th>
                        <th scope="col" className="px-5 py-4 font-semibold">DOI</th>
                        {isAdmin && <th scope="col" className="px-3 py-4 text-right font-semibold">Aksi</th>}
                    </tr>
                </thead>
                <tbody>
                    {researches.map((research) => <Research research={research} isAdmin={isAdmin} key={research.id} />)}
                    {!researches.length && <tr><td colSpan={isAdmin ? 5 : 4} className="bg-white px-5 py-8 text-center text-gray-500">Belum ada research.</td></tr>}
                </tbody>
            </table>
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
