import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const STATUS_PRIORITY = {
  Active: 0,
  Planned: 1,
  Completed: 2,
};

const ProjectHealthCard = ({ projects, tasks, loading }) => {
  const totalProjects = projects.length;
  const activeCount = projects.filter((p) => p.status === "Active").length;
  const plannedCount = projects.filter((p) => p.status === "Planned").length;
  const completedCount = projects.filter(
    (p) => p.status === "Completed"
  ).length;

  const activePct = totalProjects > 0 ? (activeCount / totalProjects) * 100 : 0;
  const plannedPct = totalProjects > 0 ? (plannedCount / totalProjects) * 100 : 0;
  const completedPct =
    totalProjects > 0 ? (completedCount / totalProjects) * 100 : 0;

  const totalTasksCount = tasks.length;
  const doneTasksCount = tasks.filter((t) => t.status === "Done").length;

  const prioritizedProjects = [...projects].sort(
    (a, b) =>
      (STATUS_PRIORITY[a.status] ?? 3) - (STATUS_PRIORITY[b.status] ?? 3)
  );

  const projectProgress = prioritizedProjects.slice(0, 4).map((project) => {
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
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0F1E33]/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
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
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0F1E33]/70">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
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
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0F1E33]/70">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                Completed
              </p>
              <p className="text-base font-bold text-blue-700 tabular-nums">
                {completedCount}
              </p>
            </Link>
          </div>

          {/* Proportional Project Status Bar */}
          {totalProjects > 0 && (
            <div className="h-2 w-full rounded-full bg-[#0F1E33]/10 overflow-hidden flex">
              {activePct > 0 && (
                <div
                  className="h-full bg-emerald-500"
                  style={{ width: `${activePct}%` }}
                  title={`Active: ${activeCount}`}
                />
              )}
              {plannedPct > 0 && (
                <div
                  className="h-full bg-slate-400"
                  style={{ width: `${plannedPct}%` }}
                  title={`Planned: ${plannedCount}`}
                />
              )}
              {completedPct > 0 && (
                <div
                  className="h-full bg-blue-500"
                  style={{ width: `${completedPct}%` }}
                  title={`Completed: ${completedCount}`}
                />
              )}
            </div>
          )}

          {/* Per-Project Progress Bars */}
          {projectProgress.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F1E33]/55">
                {totalProjects > 4
                  ? `Task Progress (Top 4 of ${totalProjects})`
                  : "Task Progress"}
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
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-between gap-2 text-xs text-[#0F1E33]/70">
            <span>
              {totalProjects} {totalProjects === 1 ? "project" : "projects"}{" "}
              &bull; {doneTasksCount}/{totalTasksCount} tasks completed
            </span>
            <Link
              to="/projects"
              className="font-medium text-[#0F1E33] hover:underline shrink-0"
            >
              View all projects
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectHealthCard;
