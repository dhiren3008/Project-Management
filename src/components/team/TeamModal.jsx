import { useState } from "react";
import { X } from "lucide-react";
import { validateMember } from "../../utils/validators";

const TeamModal = ({ onClose, onSave, editingMember }) => {
  const [formData, setFormData] = useState({
    name: editingMember?.name || "",
    role: editingMember?.role || "",
    email: editingMember?.email || "",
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

    const validationErrors = validateMember(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      name: formData.name.trim(),
      role: formData.role.trim(),
      email: formData.email.trim(),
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
            {editingMember ? "Edit Team Member" : "New Team Member"}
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

        {/* Team Member Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="member-name"
              className="block text-sm font-medium text-[#0F1E33] mb-1"
            >
              Full Name
            </label>
            <input
              id="member-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Aarav Sharma"
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="member-role"
              className="block text-sm font-medium text-[#0F1E33] mb-1"
            >
              Role
            </label>
            <input
              id="member-role"
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
            {errors.role && (
              <p className="mt-1 text-xs text-red-600">{errors.role}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="member-email"
              className="block text-sm font-medium text-[#0F1E33] mb-1"
            >
              Email Address
            </label>
            <input
              id="member-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. aarav@example.com"
              className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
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
              {editingMember ? "Update Member" : "Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeamModal;
