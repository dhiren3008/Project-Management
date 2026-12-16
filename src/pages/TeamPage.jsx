import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Briefcase,
  Mail,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import {
  fetchMembers,
  addMember,
  updateMember,
  deleteMember,
} from "../redux/actions/teamActions";
import { paginateItems } from "../utils/pagination";
import TeamSkeleton from "../components/team/TeamSkeleton";
import TeamModal from "../components/team/TeamModal";
import DeleteMemberModal from "../components/team/DeleteMemberModal";

const ITEMS_PER_PAGE = 12;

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
  const { items: members, loading, error } = useSelector((state) => state.team);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [deletingMember, setDeletingMember] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Search, filter, and sort state
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [sortBy, setSortBy] = useState("nameAsc");

  useEffect(() => {
    dispatch(fetchMembers());
  }, [dispatch]);

  // Calculate simple stats directly from the Redux team list
  const totalMembers = members.length;
  const uniqueRoles = new Set(
    members.map((member) => member.role?.trim().toLowerCase()).filter(Boolean)
  ).size;

  const statCards = [
    { label: "Total Members", value: totalMembers, icon: Users },
    { label: "Unique Roles", value: uniqueRoles, icon: Briefcase },
  ];

  // Build a unique list of roles for the dropdown
  const roleOptions = [
    ...new Set(members.map((member) => member.role?.trim()).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  // Step 1: Filter members by search text (name or email) and role
  const query = searchTerm.trim().toLowerCase();
  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(query) ||
      member.email.toLowerCase().includes(query);
    const matchesRole =
      roleFilter === "All" ||
      member.role?.trim().toLowerCase() === roleFilter.toLowerCase();

    return matchesSearch && matchesRole;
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
    searchTerm !== "" || roleFilter !== "All" || sortBy !== "nameAsc";

  const handleResetFilters = () => {
    setSearchTerm("");
    setRoleFilter("All");
    setSortBy("nameAsc");
    setCurrentPage(1);
  };

  // Step 3: Get only the cards for the current page
  const { paginatedItems, totalPages, safePage } = paginateItems(
    sortedMembers,
    currentPage,
    ITEMS_PER_PAGE
  );

  const handleOpenAdd = () => {
    setEditingMember(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member) => {
    setEditingMember(member);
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
    } else {
      dispatch(addMember(formData));
    }
  };

  const handleConfirmDelete = () => {
    if (deletingMember) {
      dispatch(deleteMember(deletingMember.id));
      setDeletingMember(null);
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
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium hover:bg-[#0F1E33]/90 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Member</span>
        </button>
      </div>

      {/* Horizontal Stats Cards (Skeleton while loading) */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: statCards.length }).map((_, index) => (
            <div
              key={index}
              className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-4 space-y-2 animate-pulse"
            >
              <div className="flex items-center justify-between">
                <div className="h-3.5 w-24 bg-slate-200 rounded" />
                <div className="h-4 w-4 bg-slate-200 rounded" />
              </div>
              <div className="h-7 w-12 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between text-[#0F1E33]/65">
                  <span className="text-xs font-medium">{stat.label}</span>
                  <Icon className="h-4 w-4 text-[#B8945B]" />
                </div>
                <p className="text-2xl font-bold text-[#0F1E33]">{stat.value}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Search, Filter, and Sort Bar */}
      <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-3.5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Search by member name or email */}
          <div className="relative">
            <Search className="h-4 w-4 text-[#0F1E33]/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search members..."
              className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 pl-9 pr-3 py-2 text-xs text-[#0F1E33] placeholder:text-[#0F1E33]/45 focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
          </div>

          {/* Filter by role */}
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by role"
            className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 px-3 py-2 text-xs text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          >
            <option value="All">All Roles</option>
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          {/* Sort members */}
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Sort members"
            className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 px-3 py-2 text-xs text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          >
            <option value="nameAsc">Sort: Name (A-Z)</option>
            <option value="nameDesc">Sort: Name (Z-A)</option>
            <option value="roleAsc">Sort: Role (A-Z)</option>
          </select>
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

      {/* Section Title */}
      <div>
        <h3 className="text-base font-semibold text-[#0F1E33]">All Members</h3>
        <p className="text-xs text-[#0F1E33]/60">
          Showing {paginatedItems.length} of {sortedMembers.length}{" "}
          {sortedMembers.length === 1 ? "member" : "members"}
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Failed to load team members: {error}. Make sure{" "}
          <code>npm run server</code> is running.
        </div>
      )}

      {/* Loading Skeleton or Team Cards */}
      {loading ? (
        <TeamSkeleton />
      ) : sortedMembers.length === 0 ? (
        <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-8 text-center text-sm text-[#0F1E33]/60">
          {members.length === 0
            ? 'No team members yet. Click "+ New Member" to add one!'
            : "No team members match your current search or filters."}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {paginatedItems.map((member) => (
              <div
                key={member.id}
                className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-3.5 flex flex-col justify-between space-y-3 hover:shadow-sm transition-shadow"
              >
                {/* Member Avatar, Name & Role */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-[#0F1E33] text-[#F4F0E8] text-xs font-semibold flex items-center justify-center shrink-0">
                      {getInitials(member.name) || "?"}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-[#0F1E33] truncate">
                        {member.name}
                      </h4>
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F4F0E8] text-[#0F1E33]/80">
                        {member.role}
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-1.5 text-xs text-[#0F1E33]/70">
                    <Mail className="h-3.5 w-3.5 text-[#B8945B] shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </div>
                </div>

                {/* Bottom Row: Edit & Delete on Bottom Right */}
                <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-end gap-1.5">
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
            ))}
          </div>

          {/* Pagination Bar (only shown when there is more than 1 page) */}
          {totalPages > 1 && (
            <div className="flex items-center justify-end gap-4 pt-2">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                className="px-3 py-1.5 rounded-lg border border-[#0F1E33]/15 bg-[#FCFBF7] text-xs font-medium text-[#0F1E33] hover:bg-[#F4F0E8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Prev
              </button>

              <span className="text-xs font-medium text-[#0F1E33]/75">
                {safePage} of {totalPages} pages
              </span>

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                className="px-3 py-1.5 rounded-lg border border-[#0F1E33]/15 bg-[#FCFBF7] text-xs font-medium text-[#0F1E33] hover:bg-[#F4F0E8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Add / Edit Modal (with blurred backdrop) */}
      {isModalOpen && (
        <TeamModal
          key={editingMember ? editingMember.id : "new"}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveMember}
          editingMember={editingMember}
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
