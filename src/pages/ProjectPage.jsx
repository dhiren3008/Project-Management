import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import {
  Activity,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Eye,
  Folder,
  LayoutGrid,
  Pencil,
  Plus,
  Table2,
  Trash2,
} from "lucide-react";
import {
  fetchProjects,
  addProject,
  updateProject,
  deleteProject,
} from "../redux/actions/projectActions";
import { fetchTasks } from "../redux/actions/taskActions";
import { paginateItems } from "../utils/pagination";
import { StatCard, StatCardGridSkeleton } from "../components/common/StatCard";
import Pagination from "../components/common/Pagination";
import { SearchInput, SelectField } from "../components/common/FilterControls";
import EmptyState from "../components/common/EmptyState";
import ViewToggle from "../components/common/ViewToggle";
import { useToast } from "../utils/useToast";
import ProjectSkeleton from "../components/projects/ProjectSkeleton";
import ProjectModal from "../components/projects/ProjectModal";
import DeleteProjectModal from "../components/projects/DeleteProjectModal";
import ProjectTable from "../components/projects/ProjectTable";

const ITEMS_PER_PAGE = 12;

const PROJECT_VIEW_OPTIONS = [
  { id: "grid", label: "Grid", icon: LayoutGrid },
  { id: "table", label: "Table", icon: Table2 },
];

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
  const toast = useToast();
  const { items: projects, loading, error } = useSelector(
    (state) => state.projects
  );
  const { items: tasks } = useSelector((state) => state.tasks);

  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [isViewOnly, setIsViewOnly] = useState(false);
  const [deletingProject, setDeletingProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [isInitialFetch, setIsInitialFetch] = useState(() => projects.length === 0);
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem("projectViewMode") === "table"
        ? "table"
        : "grid";
    } catch {
      return "grid";
    }
  });

  const handleViewChange = (nextView) => {
    setViewMode(nextView);
    try {
      localStorage.setItem("projectViewMode", nextView);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  // Read status filter from URL so sidebar quick filters work directly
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

  useEffect(() => {
    let active = true;
    Promise.resolve(dispatch(fetchProjects())).finally(() => {
      if (active) setIsInitialFetch(false);
    });
    dispatch(fetchTasks());
    return () => {
      active = false;
    };
  }, [dispatch]);

  const getProjectProgress = (project) => {
    const projectTasks = tasks.filter((t) => t.projectId === project.id);
    const doneTasks = projectTasks.filter((t) => t.status === "Done").length;
    const percent =
      projectTasks.length > 0
        ? Math.round((doneTasks / projectTasks.length) * 100)
        : project.status === "Completed"
          ? 100
          : 0;

    return {
      totalTasks: projectTasks.length,
      doneTasks,
      percent,
    };
  };

  const showInitialSkeleton =
    isInitialFetch && loading && projects.length === 0;

  // Calculate simple stats directly from the Redux projects list
  const totalCount = projects.length;
  const activeCount = projects.filter((p) => p.status === "Active").length;
  const completedCount = projects.filter((p) => p.status === "Completed").length;
  const plannedCount = projects.filter((p) => p.status === "Planned").length;
  const pct = (count) =>
    totalCount > 0 ? `${Math.round((count / totalCount) * 100)}% of total` : "0% of total";

  const statCards = [
    { label: "Total Projects", value: totalCount, icon: Folder, subtext: "All workspace" },
    { label: "Active", value: activeCount, icon: Activity, subtext: pct(activeCount) },
    { label: "Completed", value: completedCount, icon: CheckCircle2, subtext: pct(completedCount) },
    { label: "Planned", value: plannedCount, icon: Calendar, subtext: pct(plannedCount) },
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
    setSortBy("newest");
    setSearchParams({}, { replace: true });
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
    setIsViewOnly(false);
    setIsModalOpen(true);
  };

  const handleOpenView = (project) => {
    setEditingProject(project);
    setIsViewOnly(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setIsViewOnly(false);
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
      toast.success("Project updated", formData.name);
    } else {
      dispatch(addProject(formData));
      toast.success("Project created", formData.name);
    }
  };

  const handleStatusChange = (project, nextStatus) => {
    if (nextStatus === project.status) return;
    dispatch(
      updateProject(project.id, {
        ...project,
        status: nextStatus,
      })
    );
    toast.success("Status updated", `${project.name} \u2192 ${nextStatus}`);
  };

  const handleConfirmDelete = () => {
    if (deletingProject) {
      const deletedName = deletingProject.name;
      if (paginatedItems.length === 1 && safePage > 1) {
        setCurrentPage(safePage - 1);
      }
      dispatch(deleteProject(deletingProject.id));
      setDeletingProject(null);
      toast.success("Project deleted", deletedName);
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
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium shadow-xs hover:bg-[#0F1E33]/90 active:scale-[0.99] transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* 4 Stats Cards in One Horizontal Row (Skeleton only on initial empty load) */}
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Search by project name or description */}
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
            placeholder="Search projects..."
          />

          {/* Filter by status */}
          <SelectField
            value={statusFilter}
            onChange={(e) => handleStatusFilterChange(e.target.value)}
            ariaLabel="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Planned">Planned</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </SelectField>

          {/* Sort projects */}
          <SelectField
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            ariaLabel="Sort projects"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="nameAsc">Sort: Name (A-Z)</option>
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
          <h3 className="text-base font-semibold text-[#0F1E33]">All Projects</h3>
          <span className="px-2 py-0.5 rounded-full bg-white border border-[#0F1E33]/10 text-[11px] font-medium text-[#0F1E33]/75 tabular-nums">
            {paginatedItems.length} of {sortedProjects.length}
          </span>
        </div>

        <ViewToggle
          options={PROJECT_VIEW_OPTIONS}
          value={viewMode}
          onChange={handleViewChange}
        />
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-red-700">
          <span>
            Failed to load projects: {error}. Make sure{" "}
            <code>npm run server</code> is running.
          </span>
          <button
            type="button"
            onClick={() => dispatch(fetchProjects())}
            className="self-start sm:self-center shrink-0 px-3 py-1.5 rounded-lg border border-red-300 bg-white text-xs font-medium text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton or Compact Project Cards */}
      {showInitialSkeleton ? (
        <ProjectSkeleton />
      ) : sortedProjects.length === 0 ? (
        <EmptyState
          icon={Folder}
          title={
            projects.length === 0
              ? "No projects yet"
              : "No matching projects found"
          }
          description={
            projects.length === 0
              ? "Create your first project to start organizing tasks and timelines."
              : "Try adjusting your search query or status filter."
          }
          actionLabel={projects.length === 0 ? "New Project" : "Reset filters"}
          onAction={projects.length === 0 ? handleOpenAdd : handleResetFilters}
        />
      ) : (
        <>
          {viewMode === "table" ? (
            <ProjectTable
              projects={paginatedItems}
              getProjectProgress={getProjectProgress}
              onStatusChange={handleStatusChange}
              onView={handleOpenView}
              onEdit={handleOpenEdit}
              onDelete={setDeletingProject}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {paginatedItems.map((project) => {
                const badge =
                  statusStyles[project.status] || statusStyles.Planned;
                const progress = getProjectProgress(project);

                return (
                  <div
                    key={project.id}
                    className="bg-white rounded-xl border border-[#0F1E33]/10 p-4 flex flex-col justify-between space-y-3 shadow-[0_1px_2px_rgba(15,30,51,0.04)] hover:border-[#0F1E33]/20 hover:shadow-md transition-all"
                  >
                    {/* Top Icon & Status Badge */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Folder className="h-4 w-4 text-[#B8945B]" />
                        <div className="relative inline-flex items-center">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${badge.dot} absolute left-2 pointer-events-none`}
                          />
                          <select
                            value={project.status}
                            onChange={(e) =>
                              handleStatusChange(project, e.target.value)
                            }
                            aria-label={`Change status for ${project.name}`}
                            className={`appearance-none pl-4.5 pr-5 py-0.5 rounded-full text-[11px] font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B8945B] ${badge.pill}`}
                          >
                            <option value="Planned">Planned</option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                          </select>
                          <ChevronDown className="h-3 w-3 absolute right-1.5 pointer-events-none opacity-65" />
                        </div>
                      </div>

                      {/* Compact Title & Description */}
                      <div className="space-y-1">
                        <h4
                          title={project.name}
                          className="text-sm font-semibold text-[#0F1E33] truncate"
                        >
                          {project.name}
                        </h4>
                        <p
                          title={project.description}
                          className="text-xs text-[#0F1E33]/65 line-clamp-2 min-h-8"
                        >
                          {project.description}
                        </p>
                      </div>

                      {/* Task Completion Micro-Progress Bar */}
                      <div className="space-y-1 pt-1">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <Link
                            to={`/tasks?project=${project.id}`}
                            className="font-medium text-[#0F1E33]/75 hover:text-[#0F1E33] hover:underline"
                          >
                            {progress.totalTasks > 0
                              ? `${progress.doneTasks}/${progress.totalTasks} tasks done`
                              : "No tasks yet"}
                          </Link>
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
                      </div>
                    </div>

                    {/* Bottom Row: Created Date on Left, View, Edit & Delete on Bottom Right */}
                    <div className="pt-2 border-t border-[#0F1E33]/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1 text-[11px] text-[#0F1E33]/55">
                        <Calendar className="h-3 w-3" />
                        <span>{project.createdAt || "N/A"}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenView(project)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
                        >
                          <Eye className="h-3 w-3" />
                          <span>View</span>
                        </button>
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
          )}

          {/* Pagination Bar */}
          <Pagination
            safePage={safePage}
            totalPages={totalPages}
            totalItems={sortedProjects.length}
            pageSize={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* Add / Edit / View Modal (with blurred backdrop) */}
      {isModalOpen && (
        <ProjectModal
          key={editingProject ? editingProject.id : "new"}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveProject}
          editingProject={editingProject}
          isViewOnly={isViewOnly}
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
