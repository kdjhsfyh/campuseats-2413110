export function searchMenuItems(items, searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  if (!query) {
    return items;
  }

  return items.filter((item) => item.name?.toLowerCase().includes(query));
}
