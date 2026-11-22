export function paginationRange(totalItems: number, perPage: number, page: number) {
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  return { totalPages, currentPage, start: (currentPage - 1) * perPage, end: currentPage * perPage };
}
