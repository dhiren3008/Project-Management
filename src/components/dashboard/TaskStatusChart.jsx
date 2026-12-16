import { useNavigate } from "react-router-dom";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const STATUS_CONFIG = [
  { key: "Todo", label: "Todo", color: "#64748B" },
  { key: "In Progress", label: "In Progress", color: "#B8945B" },
  { key: "Done", label: "Done", color: "#10B981" },
];

const StatusTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-lg border border-[#0F1E33]/15 bg-[#FCFBF7] px-3 py-2 shadow-md text-xs">
      <div className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: item.color }}
        />
        <span className="font-semibold text-[#0F1E33]">{item.label}</span>
      </div>
      <p className="text-[#0F1E33]/75 mt-0.5 tabular-nums">
        {item.value} {item.value === 1 ? "task" : "tasks"} ({item.percent}%)
      </p>
    </div>
  );
};

const TaskStatusChart = ({ tasks, loading }) => {
  const navigate = useNavigate();
  const total = tasks.length;

  const handleStatusClick = (statusKey) => {
    navigate(`/tasks?status=${encodeURIComponent(statusKey)}`);
  };

  const chartData = STATUS_CONFIG.map((cfg) => {
    const value = tasks.filter((t) => t.status === cfg.key).length;
    return {
      ...cfg,
      value,
      percent: total > 0 ? Math.round((value / total) * 100) : 0,
    };
  });

  const nonZeroData = chartData.filter((d) => d.value > 0);

  return (
    <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-5 flex flex-col space-y-4 min-w-0 shadow-[0_1px_2px_rgba(15,30,51,0.04)]">
      <div>
        <h3 className="text-base font-semibold text-[#0F1E33]">
          Task Distribution
        </h3>
        <p className="text-xs text-[#0F1E33]/60">
          Breakdown by status &bull; Click to filter tasks
        </p>
      </div>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          <div className="mx-auto h-44 w-44 rounded-full border-16 border-slate-200" />
          <div className="grid grid-cols-3 gap-2">
            <div className="h-9 bg-slate-200 rounded-lg" />
            <div className="h-9 bg-slate-200 rounded-lg" />
            <div className="h-9 bg-slate-200 rounded-lg" />
          </div>
        </div>
      ) : total === 0 ? (
        <div className="h-52 rounded-lg border border-dashed border-[#0F1E33]/15 flex items-center justify-center p-4 text-center text-xs text-[#0F1E33]/60">
          Add tasks to visualize status distribution.
        </div>
      ) : (
        <>
          <div className="flex-1 flex items-center justify-center">
            <div className="relative h-52 w-full">
            <ResponsiveContainer width="100%" height={208}>
              <PieChart>
                <Pie
                  data={nonZeroData}
                  dataKey="value"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={nonZeroData.length > 1 ? 3 : 0}
                  stroke="none"
                  className="cursor-pointer"
                  onClick={(entry) => {
                    if (entry?.key) handleStatusClick(entry.key);
                  }}
                >
                  {nonZeroData.map((entry) => (
                    <Cell
                      key={entry.key}
                      fill={entry.color}
                      className="cursor-pointer"
                    />
                  ))}
                </Pie>
                <Tooltip content={<StatusTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Centered Total Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-[#0F1E33] tabular-nums">
                {total}
              </span>
              <span className="text-[11px] font-medium text-[#0F1E33]/60">
                Total Tasks
              </span>
            </div>
          </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {chartData.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleStatusClick(item.key)}
                className="rounded-lg bg-white/70 border border-[#0F1E33]/10 px-2.5 py-2 text-center hover:border-[#0F1E33]/25 hover:bg-white transition-colors cursor-pointer"
              >
                <div className="inline-flex items-center gap-1.5 text-[11px] text-[#0F1E33]/75">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
                <p className="text-sm font-bold text-[#0F1E33] tabular-nums mt-0.5">
                  {item.value}
                </p>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default TaskStatusChart;
