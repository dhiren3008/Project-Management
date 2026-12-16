import { useState } from "react";
import { validateTask } from "../../utils/validators";
import Modal from "../common/Modal";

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
    <Modal
      isOpen={true}
      onClose={onClose}
      title={editingTask ? "Edit Task" : "New Task"}
      titleId="task-modal-title"
    >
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
            data-autofocus
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "task-title-error" : undefined}
            placeholder="e.g. Design dashboard sidebar"
            className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          />
          {errors.title && (
            <p id="task-title-error" className="mt-1 text-xs text-red-600">
              {errors.title}
            </p>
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
              aria-invalid={Boolean(errors.projectId)}
              aria-describedby={
                errors.projectId ? "task-project-error" : undefined
              }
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
              <p id="task-project-error" className="mt-1 text-xs text-red-600">
                {errors.projectId}
              </p>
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
              aria-invalid={Boolean(errors.assigneeId)}
              aria-describedby={
                errors.assigneeId ? "task-assignee-error" : undefined
              }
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
              <p id="task-assignee-error" className="mt-1 text-xs text-red-600">
                {errors.assigneeId}
              </p>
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
              aria-invalid={Boolean(errors.status)}
              aria-describedby={errors.status ? "task-status-error" : undefined}
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            >
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            {errors.status && (
              <p id="task-status-error" className="mt-1 text-xs text-red-600">
                {errors.status}
              </p>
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
              aria-invalid={Boolean(errors.dueDate)}
              aria-describedby={
                errors.dueDate ? "task-due-date-error" : undefined
              }
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
            {errors.dueDate && (
              <p id="task-due-date-error" className="mt-1 text-xs text-red-600">
                {errors.dueDate}
              </p>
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
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "task-description-error" : undefined
            }
            placeholder="Describe what needs to be done..."
            className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          />
          {errors.description && (
            <p
              id="task-description-error"
              className="mt-1 text-xs text-red-600"
            >
              {errors.description}
            </p>
          )}
        </div>

        {/* Modal Buttons */}
        <div className="pt-2 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#0F1E33]/20 text-[#0F1E33] text-sm font-medium hover:bg-[#F4F0E8] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-sm font-medium hover:bg-[#0F1E33]/90 transition-colors cursor-pointer"
          >
            {editingTask ? "Update Task" : "Create Task"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default TaskModal;
