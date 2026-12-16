import {
  AlertCircle,
  Calendar,
  ChevronDown,
  Eye,
  Folder,
  Pencil,
  Trash2,
  User,
} from "lucide-react";
import { isTaskOverdue } from "../../utils/date";

const statusStyles = {
  Todo: {
    pill: "bg-slate-100 text-slate-700",
    dot: "bg-slate-500",
  },
  "In Progress": {
    pill: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  Done: {
    pill: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
};

const TaskTable = ({
  tasks,
  today,
  getProjectName,
  getMemberName,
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
              <th className="py-3 px-4">Task</th>
              <th className="py-3 px-4">Project</th>
              <th className="py-3 px-4">Assignee</th>
              <th className="py-3 px-4">Due Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#0F1E33]/10 text-xs">
            {tasks.map((task) => {
              const badge = statusStyles[task.status] || statusStyles.Todo;
              const overdue = isTaskOverdue(task, today);
              const projectName = getProjectName(task.projectId);
              const memberName = getMemberName(task.assigneeId);

              return (
                <tr
                  key={task.id}
                  className={`transition-colors hover:bg-[#FCFBF7] ${
                    overdue ? "bg-red-50/25" : ""
                  }`}
                >
                  {/* Title & Description */}
                  <td className="py-3 px-4 max-w-xs">
                    <p
                      title={task.title}
                      className="text-sm font-semibold text-[#0F1E33] truncate"
                    >
                      {task.title}
                    </p>
                    <p
                      title={task.description}
                      className="text-xs text-[#0F1E33]/60 truncate mt-0.5"
                    >
                      {task.description}
                    </p>
                  </td>

                  {/* Project */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5 text-[#0F1E33]/80 max-w-44">
                      <Folder className="h-3.5 w-3.5 text-[#B8945B] shrink-0" />
                      <span title={projectName} className="truncate">
                        {projectName}
                      </span>
                    </div>
                  </td>

                  {/* Assignee */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5 text-[#0F1E33]/80 max-w-40">
                      <User className="h-3.5 w-3.5 text-[#B8945B] shrink-0" />
                      <span title={memberName} className="truncate">
                        {memberName}
                      </span>
                    </div>
                  </td>

                  {/* Due Date */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 ${
                          overdue
                            ? "text-red-600 font-medium"
                            : "text-[#0F1E33]/65"
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5 shrink-0" />
                        <span>{task.dueDate || "No date"}</span>
                      </span>
                      {overdue && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-50 text-red-700">
                          <AlertCircle className="h-3 w-3" />
                          Overdue
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Inline Status Dropdown */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="relative inline-flex items-center">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${badge.dot} absolute left-2 pointer-events-none`}
                      />
                      <select
                        value={task.status}
                        onChange={(e) => onStatusChange(task, e.target.value)}
                        aria-label={`Change status for ${task.title}`}
                        className={`appearance-none pl-4.5 pr-5 py-1 rounded-full text-[11px] font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B8945B] ${badge.pill}`}
                      >
                        <option value="Todo">Todo</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                      </select>
                      <ChevronDown className="h-3 w-3 absolute right-1.5 pointer-events-none opacity-65" />
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onView(task)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        <span>View</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(task)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(task)}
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

export default TaskTable;
