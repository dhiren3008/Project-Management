import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  AlertCircle,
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
import TaskStatusChart from "../components/dashboard/TaskStatusChart";
import ProjectHealthCard from "../components/dashboard/ProjectHealthCard";
import { getTodayDate, isTaskOverdue } from "../utils/date";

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
  const overdueTasks = tasks
    .filter((task) => isTaskOverdue(task, today))
    .sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""));
  const focusTasks = [...overdueTasks, ...todaysTasks];
  const completedTasksCount = tasks.filter((t) => t.status === "Done").length;
  const completionRate =
    tasks.length > 0
      ? Math.round((completedTasksCount / tasks.length) * 100)
      : 0;

  const activeProjectsCount = projects.filter(
    (p) => p.status === "Active"
  ).length;
  const activeMembersCount = members.filter(
    (m) => (m.status || "Active") === "Active"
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
      to: "/projects",
    },
    {
      label: "Team Members",
      value: members.length,
      icon: Users,
      subtext: `${activeMembersCount} active`,
      to: "/team",
    },
    {
      label: "Today's Tasks",
      value: todaysTasks.length,
      icon: Calendar,
      subtext:
        overdueTasks.length > 0
          ? `${overdueTasks.length} overdue`
          : todaysTasks.length === 1
            ? "1 due today"
            : `${todaysTasks.length} due today`,
      to: overdueTasks.length > 0 ? "/tasks?overdue=true" : "/tasks",
    },
    {
      label: "Completed Tasks",
      value: completedTasksCount,
      icon: CheckCircle2,
      subtext: `${completionRate}% of total`,
      to: "/tasks?status=Done",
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
              to={stat.to}
            />
          ))}
        </div>
      )}

      {/* Main Row: Today's & Overdue Tasks + Task Status Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* Today's & Overdue Tasks Card */}
        <div className="lg:col-span-2 bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 space-y-4 shadow-[0_1px_2px_rgba(15,30,51,0.04)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[#0F1E33]">
                {overdueTasks.length > 0
                  ? "Today\u2019s & Overdue Tasks"
                  : "Today\u2019s Tasks"}
              </h3>
              <p className="text-xs text-[#0F1E33]/60">
                Due on {today}
                {overdueTasks.length > 0 &&
                  ` \u2022 ${overdueTasks.length} overdue`}
              </p>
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
          ) : focusTasks.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#0F1E33]/15 p-6 text-center text-sm text-[#0F1E33]/60">
              No tasks due today ({today}) or overdue. Check{" "}
              <Link to="/tasks" className="font-medium text-[#0F1E33] underline">
                all tasks
              </Link>{" "}
              to plan ahead.
            </div>
          ) : (
            /* Keep Today's Tasks compact when there are 5+ tasks by scrolling inside the card */
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {focusTasks.map((task) => {
                const overdue = isTaskOverdue(task, today);
                const isDueToday = !overdue && task.dueDate === today && task.status !== "Done";
                const metaLabel = `${getProjectName(task.projectId)} \u2022 Assigned to ${getMemberName(task.assigneeId)}`;

                const targetUrl = overdue
                  ? "/tasks?overdue=true"
                  : `/tasks?project=${task.projectId}`;

                return (
                  <Link
                    key={task.id}
                    to={targetUrl}
                    className={`p-3 rounded-lg border bg-white/75 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-white hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8945B] transition-all ${
                      overdue
                        ? "border-red-200 hover:border-red-300"
                        : "border-[#0F1E33]/10 hover:border-[#0F1E33]/25"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {overdue ? (
                        <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                      ) : task.status === "Done" ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                      ) : (
                        <CheckSquare className="h-4 w-4 text-[#B8945B] mt-0.5 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p
                          title={task.title}
                          className="text-sm font-medium text-[#0F1E33] truncate"
                        >
                          {task.title}
                        </p>
                        <p
                          title={metaLabel}
                          className="text-xs text-[#0F1E33]/60 truncate"
                        >
                          {metaLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-start sm:self-center shrink-0">
                      {overdue && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-50 text-red-700">
                          <AlertCircle className="h-3 w-3" />
                          Overdue ({task.dueDate})
                        </span>
                      )}
                      {isDueToday && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F4F0E8] text-[#0F1E33]/80 border border-[#B8945B]/30">
                          Due Today
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          statusStyles[task.status] || statusStyles.Todo
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <TaskStatusChart tasks={tasks} loading={isInitialLoading} />
      </div>

      {/* Project Summary & Health Card */}
      <ProjectHealthCard
        projects={projects}
        tasks={tasks}
        loading={isInitialLoading}
      />
    </div>
  );
};

export default DashboardPage;
