import { Link } from "react-router-dom";
import { CheckSquare, ChevronDown, Eye, Mail, Pencil, Phone, Trash2 } from "lucide-react";

const statusStyles = {
  Active: {
    pill: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  "On Leave": {
    pill: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  Inactive: {
    pill: "bg-slate-100 text-slate-700",
    dot: "bg-slate-500",
  },
};

const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
};

const TeamTable = ({
  members,
  getMemberWorkload,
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
              <th className="py-3 px-4">Member</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Phone</th>
              <th className="py-3 px-4">Workload</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#0F1E33]/10 text-xs">
            {members.map((member) => {
              const workload = getMemberWorkload(member.id);
              const memberStatus = member.status || "Active";
              const badge = statusStyles[memberStatus] || statusStyles.Active;

              return (
              <tr
                key={member.id}
                className="transition-colors hover:bg-[#FCFBF7]"
              >
                {/* Avatar & Name */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="relative h-8 w-8 rounded-full bg-[#0F1E33] text-[#F4F0E8] text-xs font-semibold flex items-center justify-center shrink-0">
                      {getInitials(member.name) || "?"}
                      <span
                        title={memberStatus}
                        className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${badge.dot}`}
                      />
                    </div>
                    <span
                      title={member.name}
                      className="text-sm font-semibold text-[#0F1E33]"
                    >
                      {member.name}
                    </span>
                  </div>
                </td>

                {/* Role */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    title={member.role}
                    className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F4F0E8] text-[#0F1E33]/80"
                  >
                    {member.role}
                  </span>
                </td>

                {/* Inline Activity Status Dropdown */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="relative inline-flex items-center">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${badge.dot} absolute left-2 pointer-events-none`}
                    />
                    <select
                      value={memberStatus}
                      onChange={(e) => onStatusChange(member, e.target.value)}
                      aria-label={`Change activity status for ${member.name}`}
                      className={`appearance-none pl-4.5 pr-5 py-1 rounded-full text-[11px] font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B8945B] ${badge.pill}`}
                    >
                      <option value="Active">Active</option>
                      <option value="On Leave">On Leave</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <ChevronDown className="h-3 w-3 absolute right-1.5 pointer-events-none opacity-65" />
                  </div>
                </td>

                {/* Email */}
                <td className="py-3 px-4 whitespace-nowrap text-[#0F1E33]/75">
                  <div className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[#B8945B] shrink-0" />
                    <span title={member.email}>{member.email}</span>
                  </div>
                </td>

                {/* Phone */}
                <td className="py-3 px-4 whitespace-nowrap text-[#0F1E33]/75 tabular-nums">
                  <div className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#B8945B] shrink-0" />
                    <span>{member.phone || "—"}</span>
                  </div>
                </td>

                {/* Workload */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <Link
                    to={`/tasks?assignee=${member.id}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FCFBF7] border border-[#0F1E33]/10 text-[11px] font-medium text-[#0F1E33]/80 hover:border-[#0F1E33]/25 transition-colors"
                  >
                    <CheckSquare className="h-3 w-3 text-[#B8945B]" />
                    <span>
                      {workload.total} {workload.total === 1 ? "task" : "tasks"}
                    </span>
                    {workload.active > 0 && (
                      <span className="text-[#0F1E33]/55">
                        ({workload.active} open)
                      </span>
                    )}
                  </Link>
                </td>

                {/* Actions */}
                <td className="py-3 px-4 whitespace-nowrap text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onView(member)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                    >
                      <Eye className="h-3 w-3" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(member)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(member)}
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

export default TeamTable;
