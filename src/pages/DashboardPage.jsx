const DashboardPage = () => {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="text-sm text-slate-500">
          Track your projects, tasks, and team progress at a glance.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <p className="text-sm text-slate-600">
          Today&apos;s Tasks and project summary cards will appear here.
        </p>
      </div>
    </div>
  );
};

export default DashboardPage;
