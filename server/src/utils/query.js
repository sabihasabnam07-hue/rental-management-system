// Helpers for search and pagination queries.

// Escape user text so it is searched literally (prevents broken or slow regular expressions).
export const contains = (text) => ({ $regex: text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" });

export async function paginate(query, countFilter, { page, limit }) {
  const [items, total] = await Promise.all([
    query.skip((page - 1) * limit).limit(limit),
    query.model.countDocuments(countFilter),
  ]);
  return { items, pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) } };
}
