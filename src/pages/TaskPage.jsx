const TaskPage = () => {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Tasks</h2>
        <p className="text-sm text-slate-500">
          Manage tasks, assign team members, search, filter, and sort.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <p className="text-sm text-slate-600">
          Task list, filters, and form will appear here.
        </p>
      </div>
    </div>
  );
};

export default TaskPage;
