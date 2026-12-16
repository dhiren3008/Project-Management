import { Link } from "react-router-dom";

/**
 * Shared KPI metric tile and matching skeleton loader.
 */
export const StatCard = ({ label, value, icon: Icon, subtext, to }) => {
  const baseClassName =
    "bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-4 space-y-2 shadow-[0_1px_2px_rgba(15,30,51,0.04)] transition-all";

  const content = (
    <>
      <div className="flex items-center justify-between gap-2 text-[#0F1E33]/65">
        <span className="text-xs font-medium">{label}</span>
        {Icon && (
          <div className="h-7 w-7 rounded-lg bg-[#F4F0E8] border border-[#0F1E33]/10 flex items-center justify-center shrink-0">
            <Icon className="h-3.5 w-3.5 text-[#B8945B]" />
          </div>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-2xl font-bold text-[#0F1E33] tabular-nums">{value}</p>
        {subtext && (
          <span className="text-[11px] font-medium text-[#0F1E33]/55 truncate">
            {subtext}
          </span>
        )}
      </div>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`block ${baseClassName} hover:border-[#0F1E33]/25 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945B]`}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className={`${baseClassName} hover:border-[#0F1E33]/20 hover:shadow-sm`}>
      {content}
    </div>
  );
};

export const StatCardGridSkeleton = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-4 space-y-2.5 shadow-[0_1px_2px_rgba(15,30,51,0.04)] animate-pulse"
        >
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-24 bg-slate-200 rounded" />
            <div className="h-7 w-7 bg-slate-200 rounded-lg" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="h-7 w-12 bg-slate-200 rounded" />
            <div className="h-3 w-16 bg-slate-200 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};
