import { useState } from "react";
import { FIELD_LIMITS, validateProject } from "../../utils/validators";
import Modal from "../common/Modal";

const ProjectModal = ({
  onClose,
  onSave,
  editingProject,
  isViewOnly = false,
}) => {
  const [formData, setFormData] = useState({
    name: editingProject?.name || "",
    description: editingProject?.description || "",
    status: editingProject?.status || "Planned",
  });
  const [errors, setErrors] = useState({});
  const [dirty, setDirty] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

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
    const fieldErrors = validateProject(formData);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] || "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isViewOnly) return;
    setHasSubmitted(true);

    const validationErrors = validateProject(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
    });
    onClose();
  };

  const fieldStyle = isViewOnly
    ? "bg-[#F4F0E8]/60 text-[#0F1E33] cursor-default opacity-100"
    : "bg-white/80 text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]";

  const modalTitle = isViewOnly
    ? "Project Details"
    : editingProject
      ? "Edit Project"
      : "New Project";

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={modalTitle}
      titleId="project-modal-title"
    >
      {/* Project Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="project-name"
              className="block text-sm font-medium text-[#0F1E33]"
            >
              Project Name
            </label>
            {!isViewOnly && (
              <span className="text-[11px] text-[#0F1E33]/50 tabular-nums">
                {formData.name.length}/{FIELD_LIMITS.PROJECT_NAME_MAX}
              </span>
            )}
          </div>
          <input
            id="project-name"
            data-autofocus={!isViewOnly ? true : undefined}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.PROJECT_NAME_MAX}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "project-name-error" : undefined}
            placeholder="e.g. Website Redesign"
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.name ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
          />
          {errors.name && (
            <p id="project-name-error" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="project-status"
            className="block text-sm font-medium text-[#0F1E33] mb-1"
          >
            Status
          </label>
          <select
            id="project-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={errors.status ? "project-status-error" : undefined}
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.status ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
          >
            <option value="Planned">Planned</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
          {errors.status && (
            <p id="project-status-error" className="mt-1 text-xs text-red-600">
              {errors.status}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="project-description"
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
            id="project-description"
            name="description"
            rows={isViewOnly ? 4 : 3}
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.DESCRIPTION_MAX}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "project-description-error" : undefined
            }
            placeholder="Describe the project goals..."
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.description ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
          />
          {errors.description && (
            <p
              id="project-description-error"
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
                {editingProject ? "Update Project" : "Create Project"}
              </button>
            </>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default ProjectModal;
