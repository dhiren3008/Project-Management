const ProjectSkeleton = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 animate-pulse"
        >
          {/* Title and status badge placeholders */}
          <div className="flex items-center justify-between gap-3">
            <div className="h-5 w-1/2 bg-slate-200 rounded" />
            <div className="h-5 w-16 bg-slate-200 rounded-full" />
          </div>

          {/* Two description line placeholders */}
          <div className="space-y-2">
            <div className="h-4 w-full bg-slate-200 rounded" />
            <div className="h-4 w-4/5 bg-slate-200 rounded" />
          </div>

          {/* Date and Edit/Delete button placeholders */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <div className="h-4 w-24 bg-slate-200 rounded" />
            <div className="flex gap-2">
              <div className="h-8 w-14 bg-slate-200 rounded-lg" />
              <div className="h-8 w-16 bg-slate-200 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectSkeleton;
