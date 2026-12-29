const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

const request = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const createItem = (item) =>
  request("/api/items", { method: "POST", body: JSON.stringify(item) });

export const getItems = () => request("/api/items");

export const getItem = (id) => request(`/api/items/${id}`);

export const updateItem = (id, updates) =>
  request(`/api/items/${id}`, { method: "PUT", body: JSON.stringify(updates) });

export const deleteItem = (id) =>
  request(`/api/items/${id}`, { method: "DELETE" });
