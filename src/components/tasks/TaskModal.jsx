import { useState } from "react";
import { getTodayDate } from "../../utils/date";
import { FIELD_LIMITS, validateTask } from "../../utils/validators";
import Modal from "../common/Modal";

const TaskModal = ({
  onClose,
  onSave,
  editingTask,
  projects,
  members,
  isViewOnly = false,
}) => {
  const [formData, setFormData] = useState({
    title: editingTask?.title || "",
    description: editingTask?.description || "",
    projectId: editingTask?.projectId || "",
    assigneeId: editingTask?.assigneeId || "",
    status: editingTask?.status || "Todo",
    dueDate: editingTask?.dueDate || "",
  });
  const [errors, setErrors] = useState({});
  const [dirty, setDirty] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const today = getTodayDate();
  const initialDueDate = editingTask?.dueDate || "";
  const validationOptions = {
    isEditing: Boolean(editingTask),
    initialDueDate,
    today,
  };
  const minDueDate =
    !editingTask || !initialDueDate || initialDueDate >= today
      ? today
      : undefined;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setDirty((prev) => ({ ...prev, [name]: true }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    if (isViewOnly) return;
    const { name } = e.target;
    if (!dirty[name] && !hasSubmitted) return;
    const fieldErrors = validateTask(formData, validationOptions);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] || "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isViewOnly) return;
    setHasSubmitted(true);

    const validationErrors = validateTask(formData, validationOptions);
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

  const fieldStyle = isViewOnly
    ? "bg-[#F4F0E8]/60 text-[#0F1E33] cursor-default opacity-100"
    : "bg-white/80 text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]";

  const modalTitle = isViewOnly
    ? "Task Details"
    : editingTask
      ? "Edit Task"
      : "New Task";

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={modalTitle}
      titleId="task-modal-title"
    >
      {/* Task Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="task-title"
              className="block text-sm font-medium text-[#0F1E33]"
            >
              Task Title
            </label>
            {!isViewOnly && (
              <span className="text-[11px] text-[#0F1E33]/50 tabular-nums">
                {formData.title.length}/{FIELD_LIMITS.TASK_TITLE_MAX}
              </span>
            )}
          </div>
          <input
            id="task-title"
            data-autofocus={!isViewOnly ? true : undefined}
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.TASK_TITLE_MAX}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "task-title-error" : undefined}
            placeholder="e.g. Design dashboard sidebar"
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.title ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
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
              onBlur={handleBlur}
              disabled={isViewOnly}
              aria-invalid={Boolean(errors.projectId)}
              aria-describedby={
                errors.projectId ? "task-project-error" : undefined
              }
              className={`w-full rounded-lg border px-3 py-2 text-sm ${
                errors.projectId ? "border-red-500" : "border-[#0F1E33]/20"
              } ${fieldStyle}`}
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
              onBlur={handleBlur}
              disabled={isViewOnly}
              aria-invalid={Boolean(errors.assigneeId)}
              aria-describedby={
                errors.assigneeId ? "task-assignee-error" : undefined
              }
              className={`w-full rounded-lg border px-3 py-2 text-sm ${
                errors.assigneeId ? "border-red-500" : "border-[#0F1E33]/20"
              } ${fieldStyle}`}
            >
              <option value="">Select team member</option>
              {members.map((member) => {
                const memberStatus = member.status || "Active";
                const isInactive =
                  memberStatus === "Inactive" &&
                  member.id !== formData.assigneeId;

                return (
                  <option
                    key={member.id}
                    value={member.id}
                    disabled={isInactive}
                  >
                    {member.name}
                    {memberStatus !== "Active" ? ` (${memberStatus})` : ""}
                  </option>
                );
              })}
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
              onBlur={handleBlur}
              disabled={isViewOnly}
              aria-invalid={Boolean(errors.status)}
              aria-describedby={errors.status ? "task-status-error" : undefined}
              className={`w-full rounded-lg border px-3 py-2 text-sm ${
                errors.status ? "border-red-500" : "border-[#0F1E33]/20"
              } ${fieldStyle}`}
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
              min={minDueDate}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isViewOnly}
              aria-invalid={Boolean(errors.dueDate)}
              aria-describedby={
                errors.dueDate ? "task-due-date-error" : undefined
              }
              className={`w-full rounded-lg border px-3 py-2 text-sm ${
                errors.dueDate ? "border-red-500" : "border-[#0F1E33]/20"
              } ${fieldStyle}`}
            />
            {errors.dueDate && (
              <p id="task-due-date-error" className="mt-1 text-xs text-red-600">
                {errors.dueDate}
              </p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="task-description"
              className="block text-sm font-medium text-[#0F1E33]"
            >
              Description
            </label>
            {!isViewOnly && (
              <span className="text-[11px] text-[#0F1E33]/50 tabular-nums">
                {formData.description.length}/{FIELD_LIMITS.DESCRIPTION_MAX}
              </span>
            )}
          </div>
          <textarea
            id="task-description"
            name="description"
            rows={isViewOnly ? 4 : 3}
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.DESCRIPTION_MAX}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "task-description-error" : undefined
            }
            placeholder="Describe what needs to be done..."
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.description ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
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
          {isViewOnly ? (
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#0F1E33]/20 text-[#0F1E33] text-sm font-medium hover:bg-[#F4F0E8] transition-colors cursor-pointer"
            >
              Close
            </button>
          ) : (
            <>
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
            </>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default TaskModal;
