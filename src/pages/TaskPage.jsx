import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Calendar,
  CheckCircle2,
  CheckSquare,
  Clock,
  Folder,
  ListTodo,
  Pencil,
  Plus,
  Search,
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
import TaskSkeleton from "../components/tasks/TaskSkeleton";
import TaskModal from "../components/tasks/TaskModal";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";

const ITEMS_PER_PAGE = 12;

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
  const {
    items: tasks,
    loading: tasksLoading,
    error,
  } = useSelector((state) => state.tasks);
  const { items: projects, loading: projectsLoading } = useSelector(
    (state) => state.projects
  );
  const { items: members, loading: membersLoading } = useSelector(
    (state) => state.team
  );

  const isLoading = tasksLoading || projectsLoading || membersLoading;

  // Modal & pagination state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Search, filter, and sort state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [assigneeFilter, setAssigneeFilter] = useState("All");
  const [sortBy, setSortBy] = useState("dueDateAsc");

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchProjects());
    dispatch(fetchMembers());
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

  const statCards = [
    { label: "Total Tasks", value: totalCount, icon: ListTodo },
    { label: "Todo", value: todoCount, icon: CheckSquare },
    { label: "In Progress", value: inProgressCount, icon: Clock },
    { label: "Done", value: doneCount, icon: CheckCircle2 },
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

    return matchesSearch && matchesStatus && matchesProject && matchesAssignee;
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
    sortBy !== "dueDateAsc";

  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setProjectFilter("All");
    setAssigneeFilter("All");
    setSortBy("dueDateAsc");
    setCurrentPage(1);
  };

  const handleOpenAdd = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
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
    } else {
      dispatch(addTask(formData));
    }
  };

  const handleConfirmDelete = () => {
    if (deletingTask) {
      dispatch(deleteTask(deletingTask.id));
      setDeletingTask(null);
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
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium hover:bg-[#0F1E33]/90 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* 4 Horizontal Stats Cards (Skeleton while loading) */}
      {isLoading ? (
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {/* Search by task title */}
          <div className="relative">
            <Search className="h-4 w-4 text-[#0F1E33]/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search tasks..."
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
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          {/* Filter by project */}
          <select
            value={projectFilter}
            onChange={(e) => {
              setProjectFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by project"
            className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 px-3 py-2 text-xs text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          >
            <option value="All">All Projects</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>

          {/* Filter by team member */}
          <select
            value={assigneeFilter}
            onChange={(e) => {
              setAssigneeFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by team member"
            className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 px-3 py-2 text-xs text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          >
            <option value="All">All Members</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>

          {/* Sort tasks */}
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Sort tasks"
            className="w-full bg-white/80 rounded-lg border border-[#0F1E33]/15 px-3 py-2 text-xs text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          >
            <option value="dueDateAsc">Sort: Due Date (Soonest)</option>
            <option value="dueDateDesc">Sort: Due Date (Latest)</option>
            <option value="titleAsc">Sort: Title (A-Z)</option>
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
        <h3 className="text-base font-semibold text-[#0F1E33]">All Tasks</h3>
        <p className="text-xs text-[#0F1E33]/60">
          Showing {paginatedItems.length} of {sortedTasks.length}{" "}
          {sortedTasks.length === 1 ? "task" : "tasks"}
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Failed to load tasks: {error}. Make sure <code>npm run server</code>{" "}
          is running.
        </div>
      )}

      {/* Loading Skeleton or Task Cards */}
      {isLoading ? (
        <TaskSkeleton />
      ) : sortedTasks.length === 0 ? (
        <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-8 text-center text-sm text-[#0F1E33]/60">
          {tasks.length === 0
            ? 'No tasks yet. Click "+ New Task" to add one!'
            : "No tasks match your current search or filters."}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {paginatedItems.map((task) => {
              const badge = statusStyles[task.status] || statusStyles.Todo;

              return (
                <div
                  key={task.id}
                  className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-3.5 flex flex-col justify-between space-y-2.5 hover:shadow-sm transition-shadow"
                >
                  <div className="space-y-2">
                    {/* Top Icon & Status Pill */}
                    <div className="flex items-center justify-between gap-2">
                      <CheckSquare className="h-4 w-4 text-[#B8945B]" />
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${badge.pill}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                        />
                        {task.status}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-[#0F1E33] truncate">
                        {task.title}
                      </h4>
                      <p className="text-xs text-[#0F1E33]/65 line-clamp-2 min-h-8">
                        {task.description}
                      </p>
                    </div>

                    {/* Project & Assigned Member */}
                    <div className="space-y-1 pt-1 text-[11px] text-[#0F1E33]/75">
                      <div className="flex items-center gap-1.5">
                        <Folder className="h-3 w-3 text-[#B8945B] shrink-0" />
                        <span className="truncate">
                          {getProjectName(task.projectId)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User className="h-3 w-3 text-[#B8945B] shrink-0" />
                        <span className="truncate">
                          {getMemberName(task.assigneeId)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Due Date on Left, Edit & Delete on Bottom Right */}
                  <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 text-[11px] text-[#0F1E33]/55">
                      <Calendar className="h-3 w-3" />
                      <span>{task.dueDate || "No date"}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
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

          {/* Pagination Bar */}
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
        </>
      )}

      {/* Add / Edit Modal (with blurred backdrop) */}
      {isModalOpen && (
        <TaskModal
          key={editingTask ? editingTask.id : "new"}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTask}
          editingTask={editingTask}
          projects={projects}
          members={members}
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
