const DashboardPage = () => {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-[#0F1E33]">Dashboard</h2>
        <p className="text-sm text-[#0F1E33]/70">
          Track your projects, tasks, and team progress at a glance.
        </p>
      </div>

      <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-6">
        <p className="text-sm text-[#0F1E33]/80">
          Today&apos;s Tasks and project summary cards will appear here.
        </p>
      </div>
    </div>
  );
};

export default DashboardPage;
