export const buildQueryParams = (filters = {}) => {
  const params = {};

  const {
    page,
    limit,
    sort,
    sortOrder,
    category_id,
    search,
    priority,
    ...restFilters
  } = filters;

  // Pagination — send page & limit directly (API uses page, not skip)
  if (page) params.page = page;
  if (limit) params.limit = limit;

  // Sorting
  if (sort && sort !== '_') params.sort = sort;
  if (sortOrder && sortOrder !== '_') params.sortOrder = sortOrder;

  // Category
  if (category_id) params.category_id = category_id;

  // Priority
  if (priority) params.priority = priority;

  // Search
  if (search) params.keyword = search;

  // Dynamic filters
  Object.entries(restFilters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params[key] = value;
    }
  });

  return params;
};