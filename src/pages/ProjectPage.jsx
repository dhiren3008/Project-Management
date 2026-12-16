import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Activity,
  Calendar,
  CheckCircle2,
  Folder,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import {
  fetchProjects,
  addProject,
  updateProject,
  deleteProject,
} from "../redux/actions/projectActions";
import { paginateItems } from "../utils/pagination";
import ProjectSkeleton from "../components/projects/ProjectSkeleton";
import ProjectModal from "../components/projects/ProjectModal";
import DeleteProjectModal from "../components/projects/DeleteProjectModal";

const ITEMS_PER_PAGE = 12; 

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

const ProjectPage = () => {
  const dispatch = useDispatch();
  const { items: projects, loading, error } = useSelector(
    (state) => state.projects
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // Calculate simple stats directly from the Redux projects list
  const totalCount = projects.length;
  const activeCount = projects.filter((p) => p.status === "Active").length;
  const completedCount = projects.filter((p) => p.status === "Completed").length;
  const plannedCount = projects.filter((p) => p.status === "Planned").length;

  const statCards = [
    { label: "Total Projects", value: totalCount, icon: Folder },
    { label: "Active", value: activeCount, icon: Activity },
    { label: "Completed", value: completedCount, icon: CheckCircle2 },
    { label: "Planned", value: plannedCount, icon: Calendar },
  ];

  // Step 1: Filter projects by search text (name or description) and status
  const query = searchTerm.trim().toLowerCase();
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query);
    const matchesStatus =
      statusFilter === "All" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Step 2: Sort a copy of the filtered list so Redux state is never mutated
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === "newest") {
      return (b.createdAt || "").localeCompare(a.createdAt || "");
    }
    if (sortBy === "oldest") {
      return (a.createdAt || "").localeCompare(b.createdAt || "");
    }
    if (sortBy === "nameAsc") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  const hasActiveFilters =
    searchTerm !== "" || statusFilter !== "All" || sortBy !== "newest";

  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setSortBy("newest");
    setCurrentPage(1);
  };

  // Step 3: Get only the cards for the current page (12 max per page)
  const { paginatedItems, totalPages, safePage } = paginateItems(
    sortedProjects,
    currentPage,
    ITEMS_PER_PAGE
  );

  const handleOpenAdd = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleSaveProject = (formData) => {
    if (editingProject) {
      dispatch(
        updateProject(editingProject.id, {
          ...editingProject,
          ...formData,
        })
      );
    } else {
      dispatch(addProject(formData));
    }
  };

  const handleConfirmDelete = () => {
    if (deletingProject) {
      dispatch(deleteProject(deletingProject.id));
      setDeletingProject(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F1E33]">Projects</h2>
          <p className="text-sm text-[#0F1E33]/65">
            Manage and track your workspace projects.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium hover:bg-[#0F1E33]/90 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* 4 Stats Cards in One Horizontal Row (Skeleton while loading) */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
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
          {/* Search by project name or description */}
          <div className="relative">
            <Search className="h-4 w-4 text-[#0F1E33]/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search projects..."
              className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 pl-9 pr-3 py-2 text-xs text-[#0F1E33] placeholder:text-[#0F1E33]/45 focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
          </div>

          {/* Filter by status */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by status"
            className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 px-3 py-2 text-xs text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          >
            <option value="All">All Statuses</option>
            <option value="Planned">Planned</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>

          {/* Sort projects */}
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Sort projects"
            className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 px-3 py-2 text-xs text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="nameAsc">Sort: Name (A-Z)</option>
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
        <h3 className="text-base font-semibold text-[#0F1E33]">All Projects</h3>
        <p className="text-xs text-[#0F1E33]/60">
          Showing {paginatedItems.length} of {sortedProjects.length}{" "}
          {sortedProjects.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Failed to load projects: {error}. Make sure{" "}
          <code>npm run server</code> is running.
        </div>
      )}

      {/* Loading Skeleton or Compact Project Cards */}
      {loading ? (
        <ProjectSkeleton />
      ) : sortedProjects.length === 0 ? (
        <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-8 text-center text-sm text-[#0F1E33]/60">
          {projects.length === 0
            ? 'No projects yet. Click "+ New Project" to add one!'
            : "No projects match your current search or filters."}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {paginatedItems.map((project) => {
              const badge =
                statusStyles[project.status] || statusStyles.Planned;

              return (
                <div
                  key={project.id}
                  className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-3.5 flex flex-col justify-between space-y-2.5 hover:shadow-sm transition-shadow"
                >
                  {/* Top Icon & Status Badge */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Folder className="h-4 w-4 text-[#B8945B]" />
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${badge.pill}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                        />
                        {project.status}
                      </span>
                    </div>

                    {/* Compact Title & Description */}
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-[#0F1E33] truncate">
                        {project.name}
                      </h4>
                      <p className="text-xs text-[#0F1E33]/65 line-clamp-2 min-h-8">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Row: Created Date on Left, Edit & Delete on Bottom Right */}
                  <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 text-[11px] text-[#0F1E33]/55">
                      <Calendar className="h-3 w-3" />
                      <span>{project.createdAt || "N/A"}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(project)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingProject(project)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-red-200 text-[11px] font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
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
        <ProjectModal
          key={editingProject ? editingProject.id : "new"}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveProject}
          editingProject={editingProject}
        />
      )}

      {/* Delete Confirmation Modal (with blurred backdrop) */}
      <DeleteProjectModal
        project={deletingProject}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default ProjectPage;
