/**
 * Returns today's local date in YYYY-MM-DD format
 * (matches <input type="date" /> and db.json date strings).
 */
export const getTodayDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/**
 * Returns true when a task has a due date earlier than today and is not Done.
 */
export const isTaskOverdue = (task, today = getTodayDate()) => {
  return Boolean(task?.dueDate && task.status !== "Done" && task.dueDate < today);
};
