const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

export const getDashboard = async () => {
  const response = await fetch(`${API_URL}/api/dashboard`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Unable to fetch dashboard");
  return data;
};
