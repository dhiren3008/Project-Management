import { useNavigate } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const SERIES = [
  { key: "Done", color: "#10B981" },
  { key: "In Progress", color: "#B8945B" },
  { key: "Todo", color: "#64748B" },
];

const WorkloadTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  const total = row.Done + row["In Progress"] + row.Todo;

  return (
    <div className="rounded-lg border border-[#0F1E33]/15 bg-[#FCFBF7] px-3 py-2 shadow-md text-xs space-y-1">
      <p className="font-semibold text-[#0F1E33]">
        {row.fullName} ({total})
      </p>
      {SERIES.map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between gap-4 text-[#0F1E33]/80"
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            {item.key}
          </span>
          <span className="font-semibold tabular-nums">{row[item.key]}</span>
        </div>
      ))}
    </div>
  );
};

const TeamWorkloadChart = ({ tasks, members, loading }) => {
  const navigate = useNavigate();

  const data = members.map((member) => {
    const memberTasks = tasks.filter((t) => t.assigneeId === member.id);
    const firstName = member.name.trim().split(/\s+/)[0] || member.name;

    return {
      memberId: member.id,
      name: firstName,
      fullName: member.name,
      Done: memberTasks.filter((t) => t.status === "Done").length,
      "In Progress": memberTasks.filter((t) => t.status === "In Progress")
        .length,
      Todo: memberTasks.filter((t) => t.status === "Todo").length,
    };
  });

  const handleBarClick = (barData) => {
    const memberId = barData?.payload?.memberId || barData?.memberId;
    if (memberId) {
      navigate(`/tasks?assignee=${memberId}`);
    }
  };

  return (
    <div className="lg:col-span-2 bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 flex flex-col justify-between space-y-4 min-w-0 shadow-[0_1px_2px_rgba(15,30,51,0.04)]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-[#0F1E33]">
            Team Workload
          </h3>
          <p className="text-xs text-[#0F1E33]/60">
            Assigned tasks per member &bull; Click a bar to view tasks
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#0F1E33]/75">
          {SERIES.map((item) => (
            <span key={item.key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.key}
            </span>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-60 flex items-end gap-4 pt-6 pb-2 px-4 animate-pulse">
          <div className="flex-1 h-28 bg-slate-200 rounded-t-md" />
          <div className="flex-1 h-44 bg-slate-200 rounded-t-md" />
          <div className="flex-1 h-20 bg-slate-200 rounded-t-md" />
          <div className="flex-1 h-36 bg-slate-200 rounded-t-md" />
          <div className="flex-1 h-24 bg-slate-200 rounded-t-md" />
        </div>
      ) : members.length === 0 || tasks.length === 0 ? (
        <div className="h-60 rounded-lg border border-dashed border-[#0F1E33]/15 flex items-center justify-center p-4 text-center text-xs text-[#0F1E33]/60">
          Add team members and tasks to see workload distribution.
        </div>
      ) : (
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="rgba(15, 30, 51, 0.08)"
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "rgba(15, 30, 51, 0.7)" }}
                axisLine={{ stroke: "rgba(15, 30, 51, 0.12)" }}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "rgba(15, 30, 51, 0.65)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(15, 30, 51, 0.04)" }}
                content={<WorkloadTooltip />}
              />
              <Bar
                dataKey="Done"
                stackId="tasks"
                fill="#10B981"
                barSize={28}
                className="cursor-pointer"
                onClick={handleBarClick}
              />
              <Bar
                dataKey="In Progress"
                stackId="tasks"
                fill="#B8945B"
                barSize={28}
                className="cursor-pointer"
                onClick={handleBarClick}
              />
              <Bar
                dataKey="Todo"
                stackId="tasks"
                fill="#64748B"
                radius={[4, 4, 0, 0]}
                barSize={28}
                className="cursor-pointer"
                onClick={handleBarClick}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default TeamWorkloadChart;
