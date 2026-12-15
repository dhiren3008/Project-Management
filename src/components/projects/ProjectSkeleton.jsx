const ProjectSkeleton = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 space-y-4 animate-pulse"
        >
          {/* Folder icon and status badge placeholders */}
          <div className="flex items-center justify-between">
            <div className="h-5 w-5 bg-[#E8E2D5] rounded" />
            <div className="h-6 w-20 bg-[#E8E2D5] rounded-full" />
          </div>

          {/* Title and description placeholders */}
          <div className="space-y-2">
            <div className="h-5 w-1/2 bg-[#E8E2D5] rounded" />
            <div className="h-4 w-full bg-[#E8E2D5] rounded" />
            <div className="h-4 w-3/4 bg-[#E8E2D5] rounded" />
          </div>

          {/* Date and bottom-right action button placeholders */}
          <div className="pt-3 border-t border-[#0F1E33]/10 flex items-center justify-between">
            <div className="h-4 w-24 bg-[#E8E2D5] rounded" />
            <div className="flex gap-2">
              <div className="h-7 w-14 bg-[#E8E2D5] rounded-md" />
              <div className="h-7 w-16 bg-[#E8E2D5] rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectSkeleton;
