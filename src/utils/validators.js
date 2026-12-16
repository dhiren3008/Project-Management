const ALLOWED_PROJECT_STATUSES = ["Planned", "Active", "Completed"];

// Returns an object of field errors; an empty {} means all fields are valid
export const validateProject = (values) => {
  const errors = {};
  const name = values.name ? values.name.trim() : "";
  const description = values.description ? values.description.trim() : "";

  if (!name) {
    errors.name = "Project name is required.";
  } else if (name.length < 3) {
    errors.name = "Project name must be at least 3 characters.";
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length < 5) {
    errors.description = "Description must be at least 5 characters.";
  }

  if (!ALLOWED_PROJECT_STATUSES.includes(values.status)) {
    errors.status = "Please select a valid project status.";
  }

  return errors;
};

// Simple email format check for beginner-friendly validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_MEMBER_STATUSES = ["Active", "On Leave", "Inactive"];

export const validateMember = (values) => {
  const errors = {};
  const name = values.name ? values.name.trim() : "";
  const role = values.role ? values.role.trim() : "";
  const email = values.email ? values.email.trim() : "";

  if (!name) {
    errors.name = "Member name is required.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!role) {
    errors.role = "Role is required.";
  } else if (role.length < 2) {
    errors.role = "Role must be at least 2 characters.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!ALLOWED_MEMBER_STATUSES.includes(values.status)) {
    errors.status = "Please select a valid activity status.";
  }

  return errors;
};

const ALLOWED_TASK_STATUSES = ["Todo", "In Progress", "Done"];

export const validateTask = (values) => {
  const errors = {};
  const title = values.title ? values.title.trim() : "";
  const description = values.description ? values.description.trim() : "";

  if (!title) {
    errors.title = "Task title is required.";
  } else if (title.length < 3) {
    errors.title = "Task title must be at least 3 characters.";
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length < 5) {
    errors.description = "Description must be at least 5 characters.";
  }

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
  }

  return errors;
};
