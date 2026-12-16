import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Shared pagination bar. Always displays when items exist and derives
 * Prev/Next targets from `safePage` so navigation stays clamped.
 */
const Pagination = ({
  safePage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  if (totalItems === 0) return null;

  const startItem = (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalItems);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
      {typeof totalItems === "number" && typeof pageSize === "number" ? (
        <p className="text-xs text-[#0F1E33]/65 tabular-nums">
          Showing {startItem}&ndash;{endItem} of {totalItems}
        </p>
      ) : (
        <span />
      )}

      <div className="flex items-center justify-end gap-2.5">
        <button
          type="button"
          aria-label="Previous page"
          disabled={safePage === 1}
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#0F1E33]/15 bg-[#FCFBF7] text-xs font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Prev</span>
        </button>

        <span className="text-xs font-medium text-[#0F1E33]/75 tabular-nums px-1">
          Page {safePage} of {totalPages}
        </span>

        <button
          type="button"
          aria-label="Next page"
          disabled={safePage === totalPages}
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#0F1E33]/15 bg-[#FCFBF7] text-xs font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
