const TaskPage = () => {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-[#0F1E33]">Tasks</h2>
        <p className="text-sm text-[#0F1E33]/70">
          Manage tasks, assign team members, search, filter, and sort.
        </p>
      </div>

      <div className="bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/10 p-6">
        <p className="text-sm text-[#0F1E33]/80">
          Task list, filters, and form will appear here.
        </p>
      </div>
    </div>
  );
};

export default TaskPage;
