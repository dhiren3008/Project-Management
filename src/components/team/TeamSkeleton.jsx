const TeamSkeleton = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-3.5 space-y-3 animate-pulse"
        >
          {/* Avatar circle, name, and role badge placeholders */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-slate-200 shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-4 w-2/3 bg-slate-200 rounded" />
              <div className="h-3 w-1/2 bg-slate-200 rounded" />
            </div>
          </div>

          {/* Email line placeholder */}
          <div className="h-3 w-4/5 bg-slate-200 rounded" />

          {/* Bottom-right Edit/Delete button placeholders */}
          <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-end gap-1.5">
            <div className="h-6 w-12 bg-slate-200 rounded-md" />
            <div className="h-6 w-14 bg-slate-200 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamSkeleton;
