// Helper function to slice any list into pages
export const paginateItems = (items, currentPage, pageSize = 16) => {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  // Keep currentPage inside valid bounds (helpful after deleting items)
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedItems = items.slice(startIndex, startIndex + pageSize);

  return {
    paginatedItems,
    totalPages,
    safePage,
  };
};
