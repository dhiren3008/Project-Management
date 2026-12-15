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
