import { Link } from "react-router-dom";
import { Calendar, ChevronDown, Eye, Folder, Pencil, Trash2 } from "lucide-react";

const statusStyles = {
  Active: {
    pill: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  Planned: {
    pill: "bg-slate-100 text-slate-700",
    dot: "bg-slate-500",
  },
  Completed: {
    pill: "bg-blue-50 text-blue-700",
    dot: "bg-blue-500",
  },
};

const ProjectTable = ({
  projects,
  getProjectProgress,
  onStatusChange,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-white rounded-xl border border-[#0F1E33]/10 shadow-[0_1px_2px_rgba(15,30,51,0.04)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#0F1E33] bg-[#0F1E33] text-[11px] font-semibold uppercase tracking-wider text-[#F4F0E8]">
              <th className="py-3 px-4">Project</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Tasks Progress</th>
              <th className="py-3 px-4">Created</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#0F1E33]/10 text-xs">
            {projects.map((project) => {
              const badge =
                statusStyles[project.status] || statusStyles.Planned;
              const progress = getProjectProgress(project);

              return (
                <tr
                  key={project.id}
                  className="transition-colors hover:bg-[#FCFBF7]"
                >
                  {/* Name & Description */}
                  <td className="py-3 px-4 max-w-md">
                    <div className="flex items-start gap-2.5">
                      <Folder className="h-4 w-4 text-[#B8945B] mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <p
                          title={project.name}
                          className="text-sm font-semibold text-[#0F1E33] truncate"
                        >
                          {project.name}
                        </p>
                        <p
                          title={project.description}
                          className="text-xs text-[#0F1E33]/60 truncate mt-0.5"
                        >
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Inline Status Dropdown */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="relative inline-flex items-center">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${badge.dot} absolute left-2 pointer-events-none`}
                      />
                      <select
                        value={project.status}
                        onChange={(e) =>
                          onStatusChange(project, e.target.value)
                        }
                        aria-label={`Change status for ${project.name}`}
                        className={`appearance-none pl-4.5 pr-5 py-1 rounded-full text-[11px] font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B8945B] ${badge.pill}`}
                      >
                        <option value="Planned">Planned</option>
                        <option value="Active">Active</option>
                        <option value="Completed">Completed</option>
                      </select>
                      <ChevronDown className="h-3 w-3 absolute right-1.5 pointer-events-none opacity-65" />
                    </div>
                  </td>

                  {/* Task Progress Bar */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <Link
                      to={`/tasks?project=${project.id}`}
                      className="block w-36 space-y-1 group"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#0F1E33]/75 group-hover:underline">
                          {progress.totalTasks > 0
                            ? `${progress.doneTasks}/${progress.totalTasks} tasks`
                            : "No tasks"}
                        </span>
                        <span className="text-[#0F1E33]/55 tabular-nums">
                          {progress.percent}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#0F1E33]/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#B8945B] transition-all"
                          style={{ width: `${progress.percent}%` }}
                        />
                      </div>
                    </Link>
                  </td>

                  {/* Created Date */}
                  <td className="py-3 px-4 whitespace-nowrap text-[#0F1E33]/65">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0F1E33]/45" />
                      <span>{project.createdAt || "N/A"}</span>
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onView(project)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        <span>View</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(project)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(project)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-red-200 text-[11px] font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectTable;
