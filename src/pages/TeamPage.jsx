import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import {
  CheckSquare,
  ChevronDown,
  Clock,
  Eye,
  LayoutGrid,
  Mail,
  Pencil,
  Phone,
  Plus,
  Table2,
  Trash2,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import {
  fetchMembers,
  addMember,
  updateMember,
  deleteMember,
} from "../redux/actions/teamActions";
import { fetchTasks } from "../redux/actions/taskActions";
import { paginateItems } from "../utils/pagination";
import { StatCard, StatCardGridSkeleton } from "../components/common/StatCard";
import Pagination from "../components/common/Pagination";
import { SearchInput, SelectField } from "../components/common/FilterControls";
import EmptyState from "../components/common/EmptyState";
import ViewToggle from "../components/common/ViewToggle";
import { useToast } from "../utils/useToast";
import TeamSkeleton from "../components/team/TeamSkeleton";
import TeamModal from "../components/team/TeamModal";
import DeleteMemberModal from "../components/team/DeleteMemberModal";
import TeamTable from "../components/team/TeamTable";

const ITEMS_PER_PAGE = 12;

const TEAM_VIEW_OPTIONS = [
  { id: "grid", label: "Grid", icon: LayoutGrid },
  { id: "table", label: "Table", icon: Table2 },
];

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

// Helper to get up to 2 initials from a member's name (e.g. "Aarav Sharma" -> "AS")
const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
};

const TeamPage = () => {
  const dispatch = useDispatch();
  const toast = useToast();
  const { items: members, loading, error } = useSelector((state) => state.team);
  const { items: tasks } = useSelector((state) => state.tasks);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [isViewOnly, setIsViewOnly] = useState(false);
  const [deletingMember, setDeletingMember] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isInitialFetch, setIsInitialFetch] = useState(() => members.length === 0);

  // Search, filter, and sort state (status synced with URL query params)
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [sortBy, setSortBy] = useState("nameAsc");
  const statusFilter = searchParams.get("status") || "All";

  const handleStatusFilterChange = (nextStatus) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextStatus === "All") {
      nextParams.delete("status");
    } else {
      nextParams.set("status", nextStatus);
    }
    setSearchParams(nextParams, { replace: true });
    setCurrentPage(1);
  };
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem("teamViewMode") === "table"
        ? "table"
        : "grid";
    } catch {
      return "grid";
    }
  });

  const handleViewChange = (nextView) => {
    setViewMode(nextView);
    try {
      localStorage.setItem("teamViewMode", nextView);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const handleRetry = () => {
    dispatch(fetchMembers());
    dispatch(fetchTasks());
  };

  useEffect(() => {
    let active = true;
    Promise.resolve(dispatch(fetchMembers())).finally(() => {
      if (active) setIsInitialFetch(false);
    });
    dispatch(fetchTasks());
    return () => {
      active = false;
    };
  }, [dispatch]);

  const showInitialSkeleton =
    isInitialFetch && loading && members.length === 0;

  // Calculate team stats directly from Redux team slice
  const totalMembers = members.length;
  const uniqueRoles = new Set(
    members.map((member) => member.role?.trim().toLowerCase()).filter(Boolean)
  ).size;
  const activeCount = members.filter(
    (m) => (m.status || "Active") === "Active"
  ).length;
  const onLeaveCount = members.filter((m) => m.status === "On Leave").length;
  const inactiveCount = members.filter((m) => m.status === "Inactive").length;
  const pct = (count) =>
    totalMembers > 0
      ? `${Math.round((count / totalMembers) * 100)}% of team`
      : "0% of team";

  const statCards = [
    {
      label: "Total Members",
      value: totalMembers,
      icon: Users,
      subtext: `${uniqueRoles} ${uniqueRoles === 1 ? "role" : "roles"}`,
    },
    {
      label: "Active",
      value: activeCount,
      icon: UserCheck,
      subtext: pct(activeCount),
    },
    {
      label: "On Leave",
      value: onLeaveCount,
      icon: Clock,
      subtext: pct(onLeaveCount),
    },
    {
      label: "Inactive",
      value: inactiveCount,
      icon: UserX,
      subtext: pct(inactiveCount),
    },
  ];

  // Build a unique list of roles for the dropdown
  const roleOptions = [
    ...new Set(members.map((member) => member.role?.trim()).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  // Step 1: Filter members by search text, activity status, and role
  const query = searchTerm.trim().toLowerCase();
  const filteredMembers = members.filter((member) => {
    const memberStatus = member.status || "Active";
    const matchesSearch =
      member.name.toLowerCase().includes(query) ||
      member.email.toLowerCase().includes(query);
    const matchesStatus =
      statusFilter === "All" || memberStatus === statusFilter;
    const matchesRole =
      roleFilter === "All" ||
      member.role?.trim().toLowerCase() === roleFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesRole;
  });

  // Step 2: Sort a copy of the filtered list so Redux state is never mutated
  const sortedMembers = [...filteredMembers].sort((a, b) => {
    if (sortBy === "nameAsc") {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === "nameDesc") {
      return b.name.localeCompare(a.name);
    }
    if (sortBy === "roleAsc") {
      return (a.role || "").localeCompare(b.role || "");
    }
    return 0;
  });

  const hasActiveFilters =
    searchTerm !== "" ||
    statusFilter !== "All" ||
    roleFilter !== "All" ||
    sortBy !== "nameAsc";

  const handleResetFilters = () => {
    setSearchTerm("");
    setRoleFilter("All");
    setSortBy("nameAsc");
    setSearchParams({}, { replace: true });
    setCurrentPage(1);
  };

  // Helper to get total and open task counts for a team member
  const getMemberWorkload = (memberId) => {
    const memberTasks = tasks.filter((t) => t.assigneeId === memberId);
    const active = memberTasks.filter((t) => t.status !== "Done").length;
    return { total: memberTasks.length, active };
  };

  // Step 3: Get only the cards for the current page
  const { paginatedItems, totalPages, safePage } = paginateItems(
    sortedMembers,
    currentPage,
    ITEMS_PER_PAGE
  );

  const handleOpenAdd = () => {
    setEditingMember(null);
    setIsViewOnly(false);
    setIsModalOpen(true);
  };

  const handleOpenView = (member) => {
    setEditingMember(member);
    setIsViewOnly(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member) => {
    setEditingMember(member);
    setIsViewOnly(false);
    setIsModalOpen(true);
  };

  const handleSaveMember = (formData) => {
    if (editingMember) {
      dispatch(
        updateMember(editingMember.id, {
          ...editingMember,
          ...formData,
        })
      );
      toast.success("Member updated", formData.name);
    } else {
      dispatch(addMember(formData));
      toast.success("Member added", formData.name);
    }
  };

  const handleStatusChange = (member, nextStatus) => {
    const currentStatus = member.status || "Active";
    if (nextStatus === currentStatus) return;
    dispatch(
      updateMember(member.id, {
        ...member,
        status: nextStatus,
      })
    );
    toast.success("Activity status updated", `${member.name} \u2192 ${nextStatus}`);
  };

  const handleConfirmDelete = () => {
    if (deletingMember) {
      const removedName = deletingMember.name;
      if (paginatedItems.length === 1 && safePage > 1) {
        setCurrentPage(safePage - 1);
      }
      dispatch(deleteMember(deletingMember.id));
      setDeletingMember(null);
      toast.success("Member removed", removedName);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F1E33]">Team</h2>
          <p className="text-sm text-[#0F1E33]/65">
            Add, edit, and organize your team members.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium shadow-xs hover:bg-[#0F1E33]/90 active:scale-[0.99] transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Member</span>
        </button>
      </div>

      {/* Horizontal Stats Cards (Skeleton only on initial empty load) */}
      {showInitialSkeleton ? (
        <StatCardGridSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {statCards.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              icon={stat.icon}
              subtext={stat.subtext}
            />
          ))}
        </div>
      )}

      {/* Search, Filter, and Sort Bar */}
      <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-3.5 space-y-3 shadow-[0_1px_2px_rgba(15,30,51,0.04)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {/* Search by member name or email */}
          <SearchInput
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            onClear={() => {
              setSearchTerm("");
              setCurrentPage(1);
            }}
            placeholder="Search members..."
          />

          {/* Filter by activity status */}
          <SelectField
            value={statusFilter}
            onChange={(e) => handleStatusFilterChange(e.target.value)}
            ariaLabel="Filter by activity status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </SelectField>

          {/* Filter by role */}
          <SelectField
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setCurrentPage(1);
            }}
            ariaLabel="Filter by role"
          >
            <option value="All">All Roles</option>
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </SelectField>

          {/* Sort members */}
          <SelectField
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            ariaLabel="Sort members"
          >
            <option value="nameAsc">Sort: Name (A-Z)</option>
            <option value="nameDesc">Sort: Name (Z-A)</option>
            <option value="roleAsc">Sort: Role (A-Z)</option>
          </SelectField>
        </div>

        {hasActiveFilters && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-medium text-[#0F1E33]/75 hover:text-[#0F1E33] underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Section Header */}
      <div className="pb-3 border-b border-[#0F1E33]/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h3 className="text-base font-semibold text-[#0F1E33]">All Members</h3>
          <span className="px-2 py-0.5 rounded-full bg-white border border-[#0F1E33]/10 text-[11px] font-medium text-[#0F1E33]/75 tabular-nums">
            {paginatedItems.length} of {sortedMembers.length}
          </span>
        </div>

        <ViewToggle
          options={TEAM_VIEW_OPTIONS}
          value={viewMode}
          onChange={handleViewChange}
        />
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-red-700">
          <span>
            Failed to load team members: {error}. Make sure{" "}
            <code>npm run server</code> is running.
          </span>
          <button
            type="button"
            onClick={handleRetry}
            className="self-start sm:self-center shrink-0 px-3 py-1.5 rounded-lg border border-red-300 bg-white text-xs font-medium text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton or Team Cards */}
      {showInitialSkeleton ? (
        <TeamSkeleton />
      ) : sortedMembers.length === 0 ? (
        <EmptyState
          icon={Users}
          title={
            members.length === 0
              ? "No team members yet"
              : "No matching team members"
          }
          description={
            members.length === 0
              ? "Add your first teammate so you can assign tasks across projects."
              : "Try updating your search text or role filter."
          }
          actionLabel={members.length === 0 ? "New Member" : "Reset filters"}
          onAction={members.length === 0 ? handleOpenAdd : handleResetFilters}
        />
      ) : (
        <>
          {viewMode === "table" ? (
            <TeamTable
              members={paginatedItems}
              getMemberWorkload={getMemberWorkload}
              onStatusChange={handleStatusChange}
              onView={handleOpenView}
              onEdit={handleOpenEdit}
              onDelete={setDeletingMember}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {paginatedItems.map((member) => {
                const workload = getMemberWorkload(member.id);
                const memberStatus = member.status || "Active";
                const badge =
                  statusStyles[memberStatus] || statusStyles.Active;

                return (
                <div
                  key={member.id}
                  className="bg-white rounded-xl border border-[#0F1E33]/10 p-4 flex flex-col justify-between space-y-3 shadow-[0_1px_2px_rgba(15,30,51,0.04)] hover:border-[#0F1E33]/20 hover:shadow-md transition-all"
                >
                  {/* Member Avatar, Name, Role & Inline Activity Status */}
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative h-9 w-9 rounded-full bg-[#0F1E33] text-[#F4F0E8] text-xs font-semibold flex items-center justify-center shrink-0">
                          {getInitials(member.name) || "?"}
                          <span
                            title={memberStatus}
                            className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${badge.dot}`}
                          />
                        </div>
                        <div className="min-w-0">
                          <h4
                            title={member.name}
                            className="text-sm font-semibold text-[#0F1E33] truncate"
                          >
                            {member.name}
                          </h4>
                          <span
                            title={member.role}
                            className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F4F0E8] text-[#0F1E33]/80 max-w-full truncate"
                          >
                            {member.role}
                          </span>
                        </div>
                      </div>

                      <div className="relative inline-flex items-center shrink-0">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${badge.dot} absolute left-2 pointer-events-none`}
                        />
                        <select
                          value={memberStatus}
                          onChange={(e) =>
                            handleStatusChange(member, e.target.value)
                          }
                          aria-label={`Change activity status for ${member.name}`}
                          className={`appearance-none pl-4.5 pr-5 py-0.5 rounded-full text-[11px] font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B8945B] ${badge.pill}`}
                        >
                          <option value="Active">Active</option>
                          <option value="On Leave">On Leave</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                        <ChevronDown className="h-3 w-3 absolute right-1.5 pointer-events-none opacity-65" />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-1.5 text-xs text-[#0F1E33]/70">
                      <Mail className="h-3.5 w-3.5 text-[#B8945B] shrink-0" />
                      <span title={member.email} className="truncate">
                        {member.email}
                      </span>
                    </div>

                    {/* Phone */}
                    {member.phone && (
                      <div className="flex items-center gap-1.5 text-xs text-[#0F1E33]/70 tabular-nums">
                        <Phone className="h-3.5 w-3.5 text-[#B8945B] shrink-0" />
                        <span>{member.phone}</span>
                      </div>
                    )}

                    {/* Assigned Workload Indicator */}
                    <Link
                      to={`/tasks?assignee=${member.id}`}
                      className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FCFBF7] border border-[#0F1E33]/10 text-[11px] hover:border-[#0F1E33]/25 transition-colors"
                    >
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#0F1E33]/80">
                        <CheckSquare className="h-3 w-3 text-[#B8945B]" />
                        <span>
                          {workload.total}{" "}
                          {workload.total === 1 ? "task" : "tasks"}
                        </span>
                      </span>
                      <span className="text-[#0F1E33]/60 tabular-nums">
                        {workload.active > 0
                          ? `${workload.active} open`
                          : workload.total > 0
                            ? "All done"
                            : "Available"}
                      </span>
                    </Link>
                  </div>

                  {/* Bottom Row: View, Edit & Delete on Bottom Right */}
                  <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenView(member)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
                    >
                      <Eye className="h-3 w-3" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(member)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingMember(member)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-red-200 text-[11px] font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          )}

          {/* Pagination Bar */}
          <Pagination
            safePage={safePage}
            totalPages={totalPages}
            totalItems={sortedMembers.length}
            pageSize={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* Add / Edit / View Modal (with blurred backdrop) */}
      {isModalOpen && (
        <TeamModal
          key={editingMember ? editingMember.id : "new"}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveMember}
          editingMember={editingMember}
          members={members}
          isViewOnly={isViewOnly}
        />
      )}

      {/* Delete Confirmation Modal (with blurred backdrop) */}
      <DeleteMemberModal
        member={deletingMember}
        onClose={() => setDeletingMember(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default TeamPage;
