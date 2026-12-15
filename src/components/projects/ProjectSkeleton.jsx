const ProjectSkeleton = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-3.5 space-y-2.5 animate-pulse"
        >
          {/* Folder icon and status badge placeholders */}
          <div className="flex items-center justify-between">
            <div className="h-4 w-4 bg-slate-200 rounded" />
            <div className="h-5 w-16 bg-slate-200 rounded-full" />
          </div>

          {/* Title and 2-line description placeholders */}
          <div className="space-y-1.5">
            <div className="h-4 w-2/3 bg-slate-200 rounded" />
            <div className="h-3 w-full bg-slate-200 rounded" />
            <div className="h-3 w-3/4 bg-slate-200 rounded" />
          </div>

          {/* Date and bottom-right action button placeholders */}
          <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-between">
            <div className="h-3 w-16 bg-slate-200 rounded" />
            <div className="flex gap-1.5">
              <div className="h-6 w-12 bg-slate-200 rounded-md" />
              <div className="h-6 w-14 bg-slate-200 rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectSkeleton;
