/**
 * Returns the next sequential string ID (e.g. "19") based on existing records.
 * Non-numeric IDs are ignored so random/hex IDs never produce NaN.
 */
export const getNextId = (items = []) => {
  const maxId = items.reduce((max, item) => {
    const idText = String(item?.id ?? "").trim();
    if (!/^\d+$/.test(idText)) return max;

    const numericId = Number.parseInt(idText, 10);
    return numericId > max ? numericId : max;
  }, 0);

  return String(maxId + 1);
};

/**
 * Resolves the next sequential ID from in-memory items when present,
 * falling back to loadItems() if the list has not been fetched yet.
 */
export const resolveNextId = async (items, loadItems) => {
  if (Array.isArray(items) && items.length > 0) {
    return getNextId(items);
  }

  const remoteItems = typeof loadItems === "function" ? await loadItems() : [];
  return getNextId(Array.isArray(remoteItems) ? remoteItems : []);
};
