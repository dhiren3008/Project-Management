import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ProjectHealthCard = ({ projects, tasks, membersCount, loading }) => {
  const activeCount = projects.filter((p) => p.status === "Active").length;
  const plannedCount = projects.filter((p) => p.status === "Planned").length;
  const completedCount = projects.filter(
    (p) => p.status === "Completed"
  ).length;

  const projectProgress = projects.slice(0, 4).map((project) => {
    const projectTasks = tasks.filter((t) => t.projectId === project.id);
    const doneTasks = projectTasks.filter((t) => t.status === "Done").length;
    const percent =
      projectTasks.length > 0
        ? Math.round((doneTasks / projectTasks.length) * 100)
        : project.status === "Completed"
          ? 100
          : 0;

    return {
      id: project.id,
      name: project.name,
      totalTasks: projectTasks.length,
      doneTasks,
      percent,
    };
  });

  return (
    <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 space-y-4 shadow-[0_1px_2px_rgba(15,30,51,0.04)]">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-[#0F1E33]">
            Project Summary
          </h3>
          <p className="text-xs text-[#0F1E33]/60">
            Status &amp; task completion across workspace
          </p>
        </div>

        <Link
          to="/projects"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#0F1E33] hover:underline shrink-0"
        >
          <span>Manage</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3 animate-pulse">
          <div className="grid grid-cols-3 gap-2">
            <div className="h-12 bg-slate-200 rounded-lg" />
            <div className="h-12 bg-slate-200 rounded-lg" />
            <div className="h-12 bg-slate-200 rounded-lg" />
          </div>
          <div className="h-10 bg-slate-200 rounded-lg" />
          <div className="h-10 bg-slate-200 rounded-lg" />
        </div>
      ) : (
        <div className="space-y-4">
          {/* Compact 3-column Status Breakdown */}
          <div className="grid grid-cols-3 gap-2">
            <Link
              to="/projects?status=Active"
              className="p-2.5 rounded-lg bg-white/70 border border-[#0F1E33]/10 text-center hover:border-[#0F1E33]/25 hover:bg-white transition-colors"
            >
              <p className="text-[11px] font-medium text-[#0F1E33]/70">
                Active
              </p>
              <p className="text-base font-bold text-emerald-700 tabular-nums">
                {activeCount}
              </p>
            </Link>

            <Link
              to="/projects?status=Planned"
              className="p-2.5 rounded-lg bg-white/70 border border-[#0F1E33]/10 text-center hover:border-[#0F1E33]/25 hover:bg-white transition-colors"
            >
              <p className="text-[11px] font-medium text-[#0F1E33]/70">
                Planned
              </p>
              <p className="text-base font-bold text-slate-700 tabular-nums">
                {plannedCount}
              </p>
            </Link>

            <Link
              to="/projects?status=Completed"
              className="p-2.5 rounded-lg bg-white/70 border border-[#0F1E33]/10 text-center hover:border-[#0F1E33]/25 hover:bg-white transition-colors"
            >
              <p className="text-[11px] font-medium text-[#0F1E33]/70">Done</p>
              <p className="text-base font-bold text-blue-700 tabular-nums">
                {completedCount}
              </p>
            </Link>
          </div>

          {/* Per-Project Progress Bars */}
          {projectProgress.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F1E33]/55">
                Task Progress
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                {projectProgress.map((item) => (
                  <Link
                    key={item.id}
                    to={`/tasks?project=${item.id}`}
                    className="block space-y-1 group"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        title={item.name}
                        className="font-medium text-[#0F1E33] group-hover:underline truncate"
                      >
                        {item.name}
                      </span>
                      <span className="text-[11px] text-[#0F1E33]/65 tabular-nums shrink-0">
                        {item.totalTasks > 0
                          ? `${item.doneTasks}/${item.totalTasks} (${item.percent}%)`
                          : `${item.percent}%`}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#0F1E33]/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#B8945B] transition-all"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-between text-xs text-[#0F1E33]/70">
            <span>Active Team Members: {membersCount}</span>
            <Link
              to="/team?status=Active"
              className="font-medium text-[#0F1E33] hover:underline"
            >
              View active
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectHealthCard;
