import { getTodayDate } from "./date";

export const FIELD_LIMITS = {
  PROJECT_NAME_MIN: 3,
  PROJECT_NAME_MAX: 60,
  DESCRIPTION_MIN: 5,
  DESCRIPTION_MAX: 300,
  MEMBER_NAME_MIN: 2,
  MEMBER_NAME_MAX: 50,
  MEMBER_ROLE_MIN: 2,
  MEMBER_ROLE_MAX: 50,
  EMAIL_MAX: 100,
  PHONE_LENGTH: 10,
  TASK_TITLE_MIN: 3,
  TASK_TITLE_MAX: 80,
  PASSWORD_MIN: 6,
  PASSWORD_MAX: 64,
};

const ALLOWED_PROJECT_STATUSES = ["Planned", "Active", "Completed"];
const ALLOWED_MEMBER_STATUSES = ["Active", "On Leave", "Inactive"];
const ALLOWED_TASK_STATUSES = ["Todo", "In Progress", "Done"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MEMBER_NAME_REGEX = /^[A-Za-z\s.'-]+$/;
const PHONE_REGEX = new RegExp(`^\\d{${FIELD_LIMITS.PHONE_LENGTH}}$`);

export const sanitizePhoneInput = (value = "") =>
  String(value).replace(/\D/g, "").slice(0, FIELD_LIMITS.PHONE_LENGTH);

const validateTextField = (
  rawValue,
  { label, requiredMessage, min, max, pattern, patternMessage }
) => {
  const value = rawValue ? rawValue.trim() : "";

  if (!value) {
    return requiredMessage || `${label} is required.`;
  }
  if (min && value.length < min) {
    return `${label} must be at least ${min} characters.`;
  }
  if (max && value.length > max) {
    return `${label} must be at most ${max} characters.`;
  }
  if (pattern && !pattern.test(value)) {
    return patternMessage || `${label} contains invalid characters.`;
  }
  return "";
};

const validateEmailField = (rawEmail) => {
  const email = rawEmail ? rawEmail.trim() : "";
  if (!email) {
    return "Email is required.";
  }
  if (email.length > FIELD_LIMITS.EMAIL_MAX) {
    return `Email must be at most ${FIELD_LIMITS.EMAIL_MAX} characters.`;
  }
  if (!EMAIL_REGEX.test(email)) {
    return "Please enter a valid email address.";
  }
  return "";
};

// Returns an object of field errors; an empty {} means all fields are valid
export const validateProject = (values) => {
  const errors = {};

  const nameError = validateTextField(values.name, {
    label: "Project name",
    min: FIELD_LIMITS.PROJECT_NAME_MIN,
    max: FIELD_LIMITS.PROJECT_NAME_MAX,
  });
  if (nameError) errors.name = nameError;

  const descriptionError = validateTextField(values.description, {
    label: "Description",
    min: FIELD_LIMITS.DESCRIPTION_MIN,
    max: FIELD_LIMITS.DESCRIPTION_MAX,
  });
  if (descriptionError) errors.description = descriptionError;

  if (!ALLOWED_PROJECT_STATUSES.includes(values.status)) {
    errors.status = "Please select a valid project status.";
  }

  return errors;
};

export const validateMember = (
  values,
  { existingMembers = [], editingId = null } = {}
) => {
  const errors = {};

  const nameError = validateTextField(values.name, {
    label: "Member name",
    min: FIELD_LIMITS.MEMBER_NAME_MIN,
    max: FIELD_LIMITS.MEMBER_NAME_MAX,
    pattern: MEMBER_NAME_REGEX,
    patternMessage:
      "Name can only contain letters, spaces, hyphens, apostrophes, and dots.",
  });
  if (nameError) errors.name = nameError;

  const roleError = validateTextField(values.role, {
    label: "Role",
    min: FIELD_LIMITS.MEMBER_ROLE_MIN,
    max: FIELD_LIMITS.MEMBER_ROLE_MAX,
  });
  if (roleError) errors.role = roleError;

  const normalizedEmail = values.email ? values.email.trim().toLowerCase() : "";
  const emailError = validateEmailField(values.email);
  if (emailError) {
    errors.email = emailError;
  } else if (
    existingMembers.some(
      (member) =>
        member.id !== editingId &&
        member.email?.trim().toLowerCase() === normalizedEmail
    )
  ) {
    errors.email = "A team member with this email already exists.";
  }

  const phone = values.phone ? values.phone.trim() : "";
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = `Phone number must be exactly ${FIELD_LIMITS.PHONE_LENGTH} digits.`;
  }

  if (!ALLOWED_MEMBER_STATUSES.includes(values.status)) {
    errors.status = "Please select a valid activity status.";
  }

  return errors;
};

export const validateTask = (
  values,
  { isEditing = false, initialDueDate = "", today = getTodayDate() } = {}
) => {
  const errors = {};

  const titleError = validateTextField(values.title, {
    label: "Task title",
    min: FIELD_LIMITS.TASK_TITLE_MIN,
    max: FIELD_LIMITS.TASK_TITLE_MAX,
  });
  if (titleError) errors.title = titleError;

  const descriptionError = validateTextField(values.description, {
    label: "Description",
    min: FIELD_LIMITS.DESCRIPTION_MIN,
    max: FIELD_LIMITS.DESCRIPTION_MAX,
  });
  if (descriptionError) errors.description = descriptionError;

  if (!values.projectId) {
    errors.projectId = "Please select a project.";
  }

  if (!values.assigneeId) {
    errors.assigneeId = "Please assign a team member.";
  }

  if (!ALLOWED_TASK_STATUSES.includes(values.status)) {
    errors.status = "Please select a valid task status.";
  }

  if (!values.dueDate) {
    errors.dueDate = "Due date is required.";
  } else if (
    values.dueDate < today &&
    (!isEditing || values.dueDate !== initialDueDate)
  ) {
    errors.dueDate = "Due date cannot be in the past.";
  }

  return errors;
};

export const validateLogin = (values) => {
  const errors = {};

  const emailError = validateEmailField(values.email);
  if (emailError) errors.email = emailError;

  const password = values.password || "";
  if (!password) {
    errors.password = "Please enter your password.";
  } else if (password.length < FIELD_LIMITS.PASSWORD_MIN) {
    errors.password = `Password must be at least ${FIELD_LIMITS.PASSWORD_MIN} characters.`;
  } else if (password.length > FIELD_LIMITS.PASSWORD_MAX) {
    errors.password = `Password must be at most ${FIELD_LIMITS.PASSWORD_MAX} characters.`;
  }

  return errors;
};
