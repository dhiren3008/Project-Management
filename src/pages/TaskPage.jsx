import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Clock,
  Eye,
  Folder,
  LayoutGrid,
  ListTodo,
  Pencil,
  Plus,
  Table2,
  Trash2,
  User,
} from "lucide-react";
import {
  fetchTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../redux/actions/taskActions";
import { fetchProjects } from "../redux/actions/projectActions";
import { fetchMembers } from "../redux/actions/teamActions";
import { paginateItems } from "../utils/pagination";
import { StatCard, StatCardGridSkeleton } from "../components/common/StatCard";
import Pagination from "../components/common/Pagination";
import { SearchInput, SelectField } from "../components/common/FilterControls";
import EmptyState from "../components/common/EmptyState";
import ViewToggle from "../components/common/ViewToggle";
import { getTodayDate, isTaskOverdue } from "../utils/date";
import { useToast } from "../utils/useToast";
import TaskSkeleton from "../components/tasks/TaskSkeleton";
import TaskModal from "../components/tasks/TaskModal";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";
import TaskTable from "../components/tasks/TaskTable";

const ITEMS_PER_PAGE = 12;

const TASK_VIEW_OPTIONS = [
  { id: "grid", label: "Grid", icon: LayoutGrid },
  { id: "table", label: "Table", icon: Table2 },
];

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

const TaskPage = () => {
  const dispatch = useDispatch();
  const toast = useToast();
  const {
    items: tasks,
    loading: tasksLoading,
    error,
  } = useSelector((state) => state.tasks);
  const { items: projects } = useSelector((state) => state.projects);
  const { items: members } = useSelector((state) => state.team);

  const [isInitialFetch, setIsInitialFetch] = useState(() => tasks.length === 0);
  const showInitialSkeleton = isInitialFetch && tasksLoading && tasks.length === 0;
  const today = getTodayDate();

  // Modal & pagination state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isViewOnly, setIsViewOnly] = useState(false);
  const [deletingTask, setDeletingTask] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem("taskViewMode") === "table"
        ? "table"
        : "grid";
    } catch {
      return "grid";
    }
  });

  const handleViewChange = (nextView) => {
    setViewMode(nextView);
    try {
      localStorage.setItem("taskViewMode", nextView);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  // Search, filter, and sort state (filters stay synced with URL query params)
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("dueDateAsc");

  const statusFilter = searchParams.get("status") || "All";
  const projectFilter = searchParams.get("project") || "All";
  const assigneeFilter = searchParams.get("assignee") || "All";
  const overdueOnly = searchParams.get("overdue") === "true";

  const updateFilterParam = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === "All") {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams, { replace: true });
    setCurrentPage(1);
  };

  const handleRetry = () => {
    dispatch(fetchTasks());
    dispatch(fetchProjects());
    dispatch(fetchMembers());
  };

  useEffect(() => {
    let active = true;
    Promise.resolve(dispatch(fetchTasks())).finally(() => {
      if (active) setIsInitialFetch(false);
    });
    dispatch(fetchProjects());
    dispatch(fetchMembers());
    return () => {
      active = false;
    };
  }, [dispatch]);

  // Simple lookup helpers for project and team member names
  const getProjectName = (projectId) => {
    const project = projects.find((item) => item.id === projectId);
    return project ? project.name : "Unknown Project";
  };

  const getMemberName = (assigneeId) => {
    const member = members.find((item) => item.id === assigneeId);
    return member ? member.name : "Unassigned";
  };

  // Summary counts from all tasks
  const totalCount = tasks.length;
  const todoCount = tasks.filter((t) => t.status === "Todo").length;
  const inProgressCount = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;
  const doneCount = tasks.filter((t) => t.status === "Done").length;
  const pct = (count) =>
    totalCount > 0 ? `${Math.round((count / totalCount) * 100)}% of total` : "0% of total";

  const statCards = [
    { label: "Total Tasks", value: totalCount, icon: ListTodo, subtext: "All workspace" },
    { label: "Todo", value: todoCount, icon: CheckSquare, subtext: pct(todoCount) },
    { label: "In Progress", value: inProgressCount, icon: Clock, subtext: pct(inProgressCount) },
    { label: "Done", value: doneCount, icon: CheckCircle2, subtext: pct(doneCount) },
  ];

  // Step 1: Filter tasks by search text, status, project, and assignee
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;
    const matchesProject =
      projectFilter === "All" || task.projectId === projectFilter;
    const matchesAssignee =
      assigneeFilter === "All" || task.assigneeId === assigneeFilter;
    const matchesOverdue = !overdueOnly || isTaskOverdue(task, today);

    return (
      matchesSearch &&
      matchesStatus &&
      matchesProject &&
      matchesAssignee &&
      matchesOverdue
    );
  });

  // Step 2: Sort a copy of the filtered list so Redux state is never mutated
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "dueDateAsc") {
      return (a.dueDate || "").localeCompare(b.dueDate || "");
    }
    if (sortBy === "dueDateDesc") {
      return (b.dueDate || "").localeCompare(a.dueDate || "");
    }
    if (sortBy === "titleAsc") {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  // Step 3: Paginate the filtered and sorted tasks
  const { paginatedItems, totalPages, safePage } = paginateItems(
    sortedTasks,
    currentPage,
    ITEMS_PER_PAGE
  );

  const hasActiveFilters =
    searchTerm !== "" ||
    statusFilter !== "All" ||
    projectFilter !== "All" ||
    assigneeFilter !== "All" ||
    overdueOnly ||
    sortBy !== "dueDateAsc";

  const handleResetFilters = () => {
    setSearchTerm("");
    setSortBy("dueDateAsc");
    setSearchParams({}, { replace: true });
    setCurrentPage(1);
  };

  const handleOpenAdd = () => {
    setEditingTask(null);
    setIsViewOnly(false);
    setIsModalOpen(true);
  };

  const handleOpenView = (task) => {
    setEditingTask(task);
    setIsViewOnly(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setIsViewOnly(false);
    setIsModalOpen(true);
  };

  const handleSaveTask = (formData) => {
    if (editingTask) {
      dispatch(
        updateTask(editingTask.id, {
          ...editingTask,
          ...formData,
        })
      );
      toast.success("Task updated", formData.title);
    } else {
      dispatch(addTask(formData));
      toast.success("Task created", formData.title);
    }
  };

  const handleStatusChange = (task, nextStatus) => {
    if (nextStatus === task.status) return;
    dispatch(
      updateTask(task.id, {
        ...task,
        status: nextStatus,
      })
    );
    toast.success("Status updated", `${task.title} \u2192 ${nextStatus}`);
  };

  const handleConfirmDelete = () => {
    if (deletingTask) {
      const deletedTitle = deletingTask.title;
      if (paginatedItems.length === 1 && safePage > 1) {
        setCurrentPage(safePage - 1);
      }
      dispatch(deleteTask(deletingTask.id));
      setDeletingTask(null);
      toast.success("Task deleted", deletedTitle);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0F1E33]">Tasks</h2>
          <p className="text-sm text-[#0F1E33]/65">
            Create tasks, assign team members, search, filter, and sort.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium shadow-xs hover:bg-[#0F1E33]/90 active:scale-[0.99] transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* 4 Horizontal Stats Cards (Skeleton only on initial empty load) */}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-2.5">
          {/* Search by task title */}
          <SearchInput
            className="sm:col-span-2 lg:col-span-4 xl:col-span-2"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            onClear={() => {
              setSearchTerm("");
              setCurrentPage(1);
            }}
            placeholder="Search tasks..."
          />

          {/* Filter by status */}
          <SelectField
            value={statusFilter}
            onChange={(e) => updateFilterParam("status", e.target.value)}
            ariaLabel="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </SelectField>

          {/* Filter by project */}
          <SelectField
            value={projectFilter}
            onChange={(e) => updateFilterParam("project", e.target.value)}
            ariaLabel="Filter by project"
          >
            <option value="All">All Projects</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </SelectField>

          {/* Filter by team member */}
          <SelectField
            value={assigneeFilter}
            onChange={(e) => updateFilterParam("assignee", e.target.value)}
            ariaLabel="Filter by team member"
          >
            <option value="All">All Members</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </SelectField>

          {/* Sort tasks */}
          <SelectField
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            ariaLabel="Sort tasks"
          >
            <option value="dueDateAsc">Sort: Due Date (Soonest)</option>
            <option value="dueDateDesc">Sort: Due Date (Latest)</option>
            <option value="titleAsc">Sort: Title (A-Z)</option>
          </SelectField>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              {overdueOnly && (
                <button
                  type="button"
                  onClick={() => updateFilterParam("overdue", "")}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-[11px] font-medium text-red-700 hover:bg-red-100 cursor-pointer"
                >
                  <AlertCircle className="h-3 w-3" />
                  <span>Overdue only &times;</span>
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-medium text-[#0F1E33]/75 hover:text-[#0F1E33] underline cursor-pointer ml-auto"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Section Header */}
      <div className="pb-3 border-b border-[#0F1E33]/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h3 className="text-base font-semibold text-[#0F1E33]">All Tasks</h3>
          <span className="px-2 py-0.5 rounded-full bg-white border border-[#0F1E33]/10 text-[11px] font-medium text-[#0F1E33]/75 tabular-nums">
            {paginatedItems.length} of {sortedTasks.length}
          </span>
        </div>

        <ViewToggle
          options={TASK_VIEW_OPTIONS}
          value={viewMode}
          onChange={handleViewChange}
        />
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-red-700">
          <span>
            Failed to load tasks: {error}. Make sure <code>npm run server</code>{" "}
            is running.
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

      {/* Loading Skeleton or Task Cards */}
      {showInitialSkeleton ? (
        <TaskSkeleton />
      ) : sortedTasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title={tasks.length === 0 ? "No tasks yet" : "No matching tasks found"}
          description={
            tasks.length === 0
              ? "Add your first task to assign work and track due dates."
              : "Try clearing or changing your search, status, project, or member filters."
          }
          actionLabel={tasks.length === 0 ? "New Task" : "Reset filters"}
          onAction={tasks.length === 0 ? handleOpenAdd : handleResetFilters}
        />
      ) : (
        <>
          {viewMode === "table" ? (
            <TaskTable
              tasks={paginatedItems}
              today={today}
              getProjectName={getProjectName}
              getMemberName={getMemberName}
              onStatusChange={handleStatusChange}
              onView={handleOpenView}
              onEdit={handleOpenEdit}
              onDelete={setDeletingTask}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {paginatedItems.map((task) => {
                const badge = statusStyles[task.status] || statusStyles.Todo;
                const overdue = isTaskOverdue(task, today);
                const projectName = getProjectName(task.projectId);
                const memberName = getMemberName(task.assigneeId);

                return (
                  <div
                    key={task.id}
                    className={`bg-white rounded-xl border p-4 flex flex-col justify-between space-y-3 shadow-[0_1px_2px_rgba(15,30,51,0.04)] hover:shadow-md transition-all ${
                      overdue
                        ? "border-red-200 hover:border-red-300"
                        : "border-[#0F1E33]/10 hover:border-[#0F1E33]/20"
                    }`}
                  >
                    <div className="space-y-2">
                      {/* Top Icon & Status Pill */}
                      <div className="flex items-center justify-between gap-2">
                        <CheckSquare className="h-4 w-4 text-[#B8945B]" />
                        <div className="flex items-center gap-1.5">
                          {overdue && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-50 text-red-700">
                              <AlertCircle className="h-3 w-3" />
                              Overdue
                            </span>
                          )}
                          <div className="relative inline-flex items-center">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${badge.dot} absolute left-2 pointer-events-none`}
                            />
                            <select
                              value={task.status}
                              onChange={(e) =>
                                handleStatusChange(task, e.target.value)
                              }
                              aria-label={`Change status for ${task.title}`}
                              className={`appearance-none pl-4.5 pr-5 py-0.5 rounded-full text-[11px] font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B8945B] ${badge.pill}`}
                            >
                              <option value="Todo">Todo</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Done">Done</option>
                            </select>
                            <ChevronDown className="h-3 w-3 absolute right-1.5 pointer-events-none opacity-65" />
                          </div>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1">
                        <h4
                          title={task.title}
                          className="text-sm font-semibold text-[#0F1E33] truncate"
                        >
                          {task.title}
                        </h4>
                        <p
                          title={task.description}
                          className="text-xs text-[#0F1E33]/65 line-clamp-2 min-h-8"
                        >
                          {task.description}
                        </p>
                      </div>

                      {/* Project & Assigned Member */}
                      <div className="space-y-1 pt-1 text-[11px] text-[#0F1E33]/75">
                        <div className="flex items-center gap-1.5">
                          <Folder className="h-3 w-3 text-[#B8945B] shrink-0" />
                          <span title={projectName} className="truncate">
                            {projectName}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User className="h-3 w-3 text-[#B8945B] shrink-0" />
                          <span title={memberName} className="truncate">
                            {memberName}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Due Date on Left, View, Edit & Delete on Bottom Right */}
                    <div className="pt-2 border-t border-[#0F1E33]/10 flex flex-wrap items-center justify-between gap-2">
                      <div
                        className={`inline-flex items-center gap-1 text-[11px] ${
                          overdue
                            ? "text-red-600 font-medium"
                            : "text-[#0F1E33]/55"
                        }`}
                      >
                        <Calendar className="h-3 w-3 shrink-0" />
                        <span>{task.dueDate || "No date"}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenView(task)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
                        >
                          <Eye className="h-3 w-3" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(task)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#0F1E33]/15 text-[11px] font-medium text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingTask(task)}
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
            totalItems={sortedTasks.length}
            pageSize={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* Add / Edit / View Modal (with blurred backdrop) */}
      {isModalOpen && (
        <TaskModal
          key={editingTask ? editingTask.id : "new"}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTask}
          editingTask={editingTask}
          projects={projects}
          members={members}
          isViewOnly={isViewOnly}
        />
      )}

      {/* Delete Confirmation Modal (with blurred backdrop) */}
      <DeleteTaskModal
        task={deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default TaskPage;
