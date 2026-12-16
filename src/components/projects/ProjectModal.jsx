import { useState } from "react";
import { X } from "lucide-react";
import { validateProject } from "../../utils/validators";

const ProjectModal = ({ onClose, onSave, editingProject }) => {
  const [formData, setFormData] = useState({
    name: editingProject?.name || "",
    description: editingProject?.description || "",
    status: editingProject?.status || "Planned",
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

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/15 shadow-xl p-6 space-y-4"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#0F1E33]">
            {editingProject ? "Edit Project" : "New Project"}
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

        {/* Project Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="project-name"
              className="block text-sm font-medium text-[#0F1E33] mb-1"
            >
              Project Name
            </label>
            <input
              id="project-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Website Redesign"
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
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
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            >
              <option value="Planned">Planned</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
            </select>
            {errors.status && (
              <p className="mt-1 text-xs text-red-600">{errors.status}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-description"
              className="block text-sm font-medium text-[#0F1E33] mb-1"
            >
              Description
            </label>
            <textarea
              id="project-description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the project goals..."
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
              {editingProject ? "Update Project" : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;
