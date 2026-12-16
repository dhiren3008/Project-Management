import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Folder,
  Users,
} from "lucide-react";
import { fetchProjects } from "../redux/actions/projectActions";
import { fetchMembers } from "../redux/actions/teamActions";
import { fetchTasks } from "../redux/actions/taskActions";
import { StatCard, StatCardGridSkeleton } from "../components/common/StatCard";

// Get today's local date in YYYY-MM-DD format (matches <input type="date" /> and db.json)
const getTodayDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const statusStyles = {
  Todo: "bg-slate-100 text-slate-700",
  "In Progress": "bg-amber-50 text-amber-700",
  Done: "bg-emerald-50 text-emerald-700",
};

const DashboardPage = () => {
  const dispatch = useDispatch();
  const {
    items: projects,
    loading: projectsLoading,
    error: projectsError,
  } = useSelector((state) => state.projects);
  const {
    items: members,
    loading: membersLoading,
    error: membersError,
  } = useSelector((state) => state.team);
  const {
    items: tasks,
    loading: tasksLoading,
    error: tasksError,
  } = useSelector((state) => state.tasks);

  const handleRetry = () => {
    dispatch(fetchProjects());
    dispatch(fetchMembers());
    dispatch(fetchTasks());
  };

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchMembers());
    dispatch(fetchTasks());
  }, [dispatch]);

  const isInitialLoading =
    (projectsLoading && projects.length === 0) ||
    (membersLoading && members.length === 0) ||
    (tasksLoading && tasks.length === 0);
  const error = projectsError || membersError || tasksError;

  const today = getTodayDate();
  const todaysTasks = tasks.filter((task) => task.dueDate === today);
  const completedTasksCount = tasks.filter((t) => t.status === "Done").length;
  const completionRate =
    tasks.length > 0
      ? Math.round((completedTasksCount / tasks.length) * 100)
      : 0;

  const activeProjectsCount = projects.filter(
    (p) => p.status === "Active"
  ).length;
  const plannedProjectsCount = projects.filter(
    (p) => p.status === "Planned"
  ).length;
  const completedProjectsCount = projects.filter(
    (p) => p.status === "Completed"
  ).length;

  const getProjectName = (projectId) => {
    const project = projects.find((item) => item.id === projectId);
    return project ? project.name : "Unknown Project";
  };

  const getMemberName = (assigneeId) => {
    const member = members.find((item) => item.id === assigneeId);
    return member ? member.name : "Unassigned";
  };

  const statCards = [
    {
      label: "Total Projects",
      value: projects.length,
      icon: Folder,
      subtext: `${activeProjectsCount} active`,
    },
    {
      label: "Team Members",
      value: members.length,
      icon: Users,
      subtext: "Workspace team",
    },
    {
      label: "Today's Tasks",
      value: todaysTasks.length,
      icon: Calendar,
      subtext: todaysTasks.length === 1 ? "1 due today" : `${todaysTasks.length} due today`,
    },
    {
      label: "Completed Tasks",
      value: completedTasksCount,
      icon: CheckCircle2,
      subtext: `${completionRate}% of total`,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#0F1E33]">Dashboard</h2>
        <p className="text-sm text-[#0F1E33]/65">
          Track your projects, team, and today&apos;s tasks at a glance.
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-red-700">
          <span>
            Failed to load dashboard data: {error}. Make sure{" "}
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

      {/* Top 4 KPI Cards (Skeleton only on initial empty load) */}
      {isInitialLoading ? (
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

      {/* Main Dashboard Grid: Today's Tasks + Project Summary (items-start stops shorter cards from stretching) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        {/* Today's Tasks Card */}
        <div className="lg:col-span-2 bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[#0F1E33]">
                Today&apos;s Tasks
              </h3>
              <p className="text-xs text-[#0F1E33]/60">Due on {today}</p>
            </div>

            <Link
              to="/tasks"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0F1E33] hover:underline"
            >
              <span>View all</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isInitialLoading ? (
            <div className="space-y-2.5">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg border border-[#0F1E33]/10 flex items-center justify-between animate-pulse"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="h-4 w-1/2 bg-slate-200 rounded" />
                    <div className="h-3 w-1/3 bg-slate-200 rounded" />
                  </div>
                  <div className="h-5 w-16 bg-slate-200 rounded-full" />
                </div>
              ))}
            </div>
          ) : todaysTasks.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#0F1E33]/15 p-6 text-center text-sm text-[#0F1E33]/60">
              No tasks due today ({today}). Check{" "}
              <Link to="/tasks" className="font-medium text-[#0F1E33] underline">
                all tasks
              </Link>{" "}
              to plan ahead.
            </div>
          ) : (
            /* Keep Today's Tasks compact when there are 5+ tasks by scrolling inside the card */
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {todaysTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-3 rounded-lg border border-[#0F1E33]/10 bg-white/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CheckSquare className="h-4 w-4 text-[#B8945B] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0F1E33] truncate">
                        {task.title}
                      </p>
                      <p className="text-xs text-[#0F1E33]/60 truncate">
                        {getProjectName(task.projectId)} &bull; Assigned to{" "}
                        {getMemberName(task.assigneeId)}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`self-start sm:self-center shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      statusStyles[task.status] || statusStyles.Todo
                    }`}
                  >
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Project Summary Card */}
        <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[#0F1E33]">
                Project Summary
              </h3>
              <p className="text-xs text-[#0F1E33]/60">
                Status breakdown across workspace
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0F1E33] hover:underline"
            >
              <span>Manage</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isInitialLoading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-10 bg-slate-200 rounded-lg" />
              <div className="h-10 bg-slate-200 rounded-lg" />
              <div className="h-10 bg-slate-200 rounded-lg" />
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="p-3 rounded-lg bg-white/60 border border-[#0F1E33]/10 flex items-center justify-between">
                <span className="text-xs font-medium text-[#0F1E33]/80">
                  Active Projects
                </span>
                <span className="text-sm font-bold text-emerald-700">
                  {activeProjectsCount}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-white/60 border border-[#0F1E33]/10 flex items-center justify-between">
                <span className="text-xs font-medium text-[#0F1E33]/80">
                  Planned Projects
                </span>
                <span className="text-sm font-bold text-slate-700">
                  {plannedProjectsCount}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-white/60 border border-[#0F1E33]/10 flex items-center justify-between">
                <span className="text-xs font-medium text-[#0F1E33]/80">
                  Completed Projects
                </span>
                <span className="text-sm font-bold text-blue-700">
                  {completedProjectsCount}
                </span>
              </div>

              <div className="pt-2 border-t border-[#0F1E33]/10 flex items-center justify-between text-xs text-[#0F1E33]/70">
                <span>Active Team Members: {members.length}</span>
                <Link
                  to="/team"
                  className="font-medium text-[#0F1E33] hover:underline"
                >
                  View team
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
