import { 
    Pagination, 
    PaginationContent, 
    PaginationEllipsis, 
    PaginationItem, 
    PaginationLink, 
    PaginationNext, 
    PaginationPrevious 
} from "@/components/ui/pagination";

export default function PaginationComp({ totalItems, itemPerPage, currentPage, setPage }: { totalItems: number, itemPerPage: number, currentPage: number, setPage: (page: number) => void })
{
    const totalPage = Math.ceil(totalItems/itemPerPage);
    console.log("totalPage: "+totalPage)

    const PaginationItems = [];

    if (totalPage > 1 && currentPage > 1)
        PaginationItems.push(
            <PaginationItem>
                <PaginationPrevious onClick={() => setPage(currentPage-1)}/>
            </PaginationItem>
        )

    for (let ii = currentPage-3; ii > 1 && ii < currentPage; ii++)
    {
        const PaginationItemVar = (
            <PaginationItem key={ii}>
                <PaginationLink>{ii+1}</PaginationLink>
            </PaginationItem>
        );
        PaginationItems.push(PaginationItemVar);
    }

    PaginationItems.push(
        <PaginationItem>
            <PaginationLink isActive>{currentPage}</PaginationLink>
        </PaginationItem>
    )

    for (let ii = currentPage+1; ii < totalPage && ii < currentPage+3; ii++)
    {
        const PaginationItemVar = (
            <PaginationItem key={ii}>
                <PaginationLink>{ii+1}</PaginationLink>
            </PaginationItem>
        );
        PaginationItems.push(PaginationItemVar);
    }

    if (totalPage > 1 && currentPage < totalPage)
        PaginationItems.push(
            <PaginationItem>
                <PaginationNext onClick={() => setPage(currentPage+1)}/>
            </PaginationItem>
        );
    
    return (
        <Pagination>
            <PaginationContent>
                {PaginationItems}
            </PaginationContent>
        </Pagination>
    );
}