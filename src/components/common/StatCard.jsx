/**
 * Shared KPI metric tile and matching skeleton loader.
 */
export const StatCard = ({ label, value, icon: Icon, subtext }) => {
  return (
    <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-4 space-y-1.5">
      <div className="flex items-center justify-between text-[#0F1E33]/65">
        <span className="text-xs font-medium">{label}</span>
        {Icon && <Icon className="h-4 w-4 text-[#B8945B] shrink-0" />}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-2xl font-bold text-[#0F1E33] tabular-nums">{value}</p>
        {subtext && (
          <span className="text-[11px] font-medium text-[#0F1E33]/55 truncate">
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
};

export const StatCardGridSkeleton = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-4 space-y-2 animate-pulse"
        >
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-24 bg-slate-200 rounded" />
            <div className="h-4 w-4 bg-slate-200 rounded" />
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
