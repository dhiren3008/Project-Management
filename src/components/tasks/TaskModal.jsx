import { useState } from "react";
import { X } from "lucide-react";
import { validateTask } from "../../utils/validators";

const TaskModal = ({ onClose, onSave, editingTask, projects, members }) => {
  const [formData, setFormData] = useState({
    title: editingTask?.title || "",
    description: editingTask?.description || "",
    projectId: editingTask?.projectId || "",
    assigneeId: editingTask?.assigneeId || "",
    status: editingTask?.status || "Todo",
    dueDate: editingTask?.dueDate || "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateTask(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/15 shadow-xl p-6 space-y-4 max-h-[90vh] overflow-y-auto"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#0F1E33]">
            {editingTask ? "Edit Task" : "New Task"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#0F1E33]/60 hover:text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Task Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="task-title"
              className="block text-sm font-medium text-[#0F1E33] mb-1"
            >
              Task Title
            </label>
            <input
              id="task-title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Design dashboard sidebar"
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-600">{errors.title}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="task-project"
                className="block text-sm font-medium text-[#0F1E33] mb-1"
              >
                Project
              </label>
              <select
                id="task-project"
                name="projectId"
                value={formData.projectId}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
              >
                <option value="">Select a project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
              {errors.projectId && (
                <p className="mt-1 text-xs text-red-600">{errors.projectId}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="task-assignee"
                className="block text-sm font-medium text-[#0F1E33] mb-1"
              >
                Assign To
              </label>
              <select
                id="task-assignee"
                name="assigneeId"
                value={formData.assigneeId}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
              >
                <option value="">Select team member</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
              {errors.assigneeId && (
                <p className="mt-1 text-xs text-red-600">{errors.assigneeId}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="task-status"
                className="block text-sm font-medium text-[#0F1E33] mb-1"
              >
                Status
              </label>
              <select
                id="task-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
              >
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
              {errors.status && (
                <p className="mt-1 text-xs text-red-600">{errors.status}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="task-due-date"
                className="block text-sm font-medium text-[#0F1E33] mb-1"
              >
                Due Date
              </label>
              <input
                id="task-due-date"
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-red-600">{errors.dueDate}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="task-description"
              className="block text-sm font-medium text-[#0F1E33] mb-1"
            >
              Description
            </label>
            <textarea
              id="task-description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what needs to be done..."
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600">{errors.description}</p>
            )}
          </div>

          {/* Modal Buttons */}
          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#0F1E33]/20 text-[#0F1E33] text-sm font-medium hover:bg-[#F4F0E8] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium hover:bg-[#192F4F] cursor-pointer"
            >
              {editingTask ? "Update Task" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
