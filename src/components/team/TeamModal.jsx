import { useState } from "react";
import { validateMember } from "../../utils/validators";
import Modal from "../common/Modal";

const TeamModal = ({
  onClose,
  onSave,
  editingMember,
  isViewOnly = false,
}) => {
  const [formData, setFormData] = useState({
    name: editingMember?.name || "",
    role: editingMember?.role || "",
    email: editingMember?.email || "",
    status: editingMember?.status || "Active",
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
    if (isViewOnly) return;

    const validationErrors = validateMember(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      name: formData.name.trim(),
      role: formData.role.trim(),
      email: formData.email.trim(),
      status: formData.status,
    });
    onClose();
  };

  const fieldStyle = isViewOnly
    ? "bg-[#F4F0E8]/60 text-[#0F1E33] cursor-default opacity-100"
    : "bg-white/80 text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B]";

  const modalTitle = isViewOnly
    ? "Team Member Details"
    : editingMember
      ? "Edit Team Member"
      : "New Team Member";

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={modalTitle}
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
            data-autofocus={!isViewOnly ? true : undefined}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "member-name-error" : undefined}
            placeholder="e.g. Aarav Sharma"
            className={`w-full rounded-lg border border-[#0F1E33]/20 px-3 py-2 text-sm ${fieldStyle}`}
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
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "member-role-error" : undefined}
            placeholder="e.g. Frontend Developer"
            className={`w-full rounded-lg border border-[#0F1E33]/20 px-3 py-2 text-sm ${fieldStyle}`}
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
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "member-email-error" : undefined}
            placeholder="e.g. aarav@example.com"
            className={`w-full rounded-lg border border-[#0F1E33]/20 px-3 py-2 text-sm ${fieldStyle}`}
          />
          {errors.email && (
            <p id="member-email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="member-status"
            className="block text-sm font-medium text-[#0F1E33] mb-1"
          >
            Activity Status
          </label>
          <select
            id="member-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={errors.status ? "member-status-error" : undefined}
            className={`w-full rounded-lg border border-[#0F1E33]/20 px-3 py-2 text-sm ${fieldStyle}`}
          >
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
          {errors.status && (
            <p id="member-status-error" className="mt-1 text-xs text-red-600">
              {errors.status}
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
                {editingMember ? "Update Member" : "Add Member"}
              </button>
            </>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default TeamModal;
