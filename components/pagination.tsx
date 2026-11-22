import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { paginationRange } from "@/lib/pagination-range";

export default function PaginationComp({ totalItems, itemPerPage, currentPage, setPage }: { totalItems: number; itemPerPage: number; currentPage: number; setPage: (page: number) => void }) {
  const range = paginationRange(totalItems, itemPerPage, currentPage);
  if (range.totalPages <= 1) return null;
  return <Pagination><PaginationContent className="flex-wrap justify-center">
    <PaginationItem><Button type="button" variant="ghost" disabled={range.currentPage === 1} onClick={() => setPage(range.currentPage - 1)}>Previous</Button></PaginationItem>
    {Array.from({ length: range.totalPages }, (_, index) => index + 1).map((page) => <PaginationItem key={page}><Button type="button" size="icon" variant={page === range.currentPage ? "outline" : "ghost"} aria-label={`Halaman ${page}`} aria-current={page === range.currentPage ? "page" : undefined} onClick={() => setPage(page)}>{page}</Button></PaginationItem>)}
    <PaginationItem><Button type="button" variant="ghost" disabled={range.currentPage === range.totalPages} onClick={() => setPage(range.currentPage + 1)}>Next</Button></PaginationItem>
  </PaginationContent></Pagination>;
}
