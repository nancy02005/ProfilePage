export function createPaginationControls(totalPages, currentPage) {
  if (totalPages <= 1) return '';

  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + maxVisible - 1);
  start = Math.max(1, end - maxVisible + 1);

  pages.push(`<button type="button" data-page="${Math.max(1, currentPage - 1)}">Prev</button>`);
  for (let page = start; page <= end; page += 1) {
    pages.push(`<button type="button" data-page="${page}">${page}</button>`);
  }
  pages.push(`<button type="button" data-page="${Math.min(totalPages, currentPage + 1)}">Next</button>`);

  return `<div class="pagination" data-pagination>${pages.join('')}</div>`;
}

export function renderPagination(totalPages, currentPage) {
  return createPaginationControls(totalPages, currentPage);
}
