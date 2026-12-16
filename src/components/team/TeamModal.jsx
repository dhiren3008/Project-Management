import { useState } from "react";
import { validateMember } from "../../utils/validators";
import Modal from "../common/Modal";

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
    <Modal
      isOpen={true}
      onClose={onClose}
      title={editingMember ? "Edit Team Member" : "New Team Member"}
      titleId="team-modal-title"
    >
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
            data-autofocus
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "member-name-error" : undefined}
            placeholder="e.g. Aarav Sharma"
            className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          />
          {errors.name && (
            <p id="member-name-error" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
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
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "member-role-error" : undefined}
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          />
          {errors.role && (
            <p id="member-role-error" className="mt-1 text-xs text-red-600">
              {errors.role}
            </p>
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
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "member-email-error" : undefined}
            placeholder="e.g. aarav@example.com"
            className="w-full rounded-lg border border-[#0F1E33]/20 bg-white/80 px-3 py-2 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
          />
          {errors.email && (
            <p id="member-email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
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
            {editingMember ? "Update Member" : "Add Member"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default TeamModal;
