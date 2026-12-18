const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path = "", options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers }
    });
  } catch {
    throw new Error("Cannot connect to TaskFlow API. Check that the backend is running.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Something went wrong. Please try again.");
  }
  return result;
}

export const taskService = {
  getAll: () => request("/tasks"),
  create: (task) => request("/tasks", { method: "POST", body: JSON.stringify(task) }),
  update: (id, updates) => request(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(updates) }),
  remove: (id) => request(`/tasks/${id}`, { method: "DELETE" })
};