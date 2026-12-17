import { useState } from "react";
import {
  FIELD_LIMITS,
  sanitizePhoneInput,
  validateMember,
} from "../../utils/validators";
import Modal from "../common/Modal";

const TeamModal = ({
  onClose,
  onSave,
  editingMember,
  members = [],
  isViewOnly = false,
}) => {
  const [formData, setFormData] = useState({
    name: editingMember?.name || "",
    role: editingMember?.role || "",
    email: editingMember?.email || "",
    phone: editingMember?.phone || "",
    status: editingMember?.status || "Active",
  });
  const [errors, setErrors] = useState({});
  const [dirty, setDirty] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const validationOptions = {
    existingMembers: members,
    editingId: editingMember?.id ?? null,
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === "phone" ? sanitizePhoneInput(value) : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    setDirty((prev) => ({ ...prev, [name]: true }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    if (isViewOnly) return;
    const { name } = e.target;
    if (!dirty[name] && !hasSubmitted) return;
    const fieldErrors = validateMember(formData, validationOptions);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] || "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isViewOnly) return;
    setHasSubmitted(true);

    const validationErrors = validateMember(formData, validationOptions);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      name: formData.name.trim(),
      role: formData.role.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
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
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="member-name"
              className="block text-sm font-medium text-[#0F1E33]"
            >
              Full Name
            </label>
            {!isViewOnly && (
              <span className="text-[11px] text-[#0F1E33]/50 tabular-nums">
                {formData.name.length}/{FIELD_LIMITS.MEMBER_NAME_MAX}
              </span>
            )}
          </div>
          <input
            id="member-name"
            data-autofocus={!isViewOnly ? true : undefined}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.MEMBER_NAME_MAX}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "member-name-error" : undefined}
            placeholder="e.g. Aarav Sharma"
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.name ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
          />
          {errors.name && (
            <p id="member-name-error" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="member-role"
              className="block text-sm font-medium text-[#0F1E33]"
            >
              Role
            </label>
            {!isViewOnly && (
              <span className="text-[11px] text-[#0F1E33]/50 tabular-nums">
                {formData.role.length}/{FIELD_LIMITS.MEMBER_ROLE_MAX}
              </span>
            )}
          </div>
          <input
            id="member-role"
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.MEMBER_ROLE_MAX}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "member-role-error" : undefined}
            placeholder="e.g. Frontend Developer"
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.role ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
          />
          {errors.role && (
            <p id="member-role-error" className="mt-1 text-xs text-red-600">
              {errors.role}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="member-email"
              className="block text-sm font-medium text-[#0F1E33]"
            >
              Email Address
            </label>
            {!isViewOnly && (
              <span className="text-[11px] text-[#0F1E33]/50 tabular-nums">
                {formData.email.length}/{FIELD_LIMITS.EMAIL_MAX}
              </span>
            )}
          </div>
          <input
            id="member-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.EMAIL_MAX}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "member-email-error" : undefined}
            placeholder="e.g. aarav@example.com"
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.email ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
          />
          {errors.email && (
            <p id="member-email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="member-phone"
              className="block text-sm font-medium text-[#0F1E33]"
            >
              Phone Number
            </label>
            {!isViewOnly && (
              <span className="text-[11px] text-[#0F1E33]/50 tabular-nums">
                {formData.phone.length}/{FIELD_LIMITS.PHONE_LENGTH}
              </span>
            )}
          </div>
          <input
            id="member-phone"
            type="tel"
            inputMode="numeric"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.PHONE_LENGTH}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "member-phone-error" : undefined}
            placeholder="e.g. 9876543210"
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.phone ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
          />
          {errors.phone && (
            <p id="member-phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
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
            onBlur={handleBlur}
            disabled={isViewOnly}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={errors.status ? "member-status-error" : undefined}
            className={`w-full rounded-lg border px-3 py-2 text-sm ${
              errors.status ? "border-red-500" : "border-[#0F1E33]/20"
            } ${fieldStyle}`}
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
