
import { API_URL } from "../../../config/api";

const BASE_URL = `${API_URL}/api/codespace`;

async function request(path, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Хатогӣ ҳангоми ирсоли дархост");
  }

  return data;
}

export const codeSpaceApi = {
  getTasks: () => request("/tasks"),

  getTask: (id) => request(`/tasks/${id}`),

  submitTask: (id, code) =>
    request(`/tasks/${id}/submit`, {
      method: "POST",
      body: JSON.stringify({ code })
    }),

  getProjects: () => request("/projects"),

  getProject: (id) => request(`/projects/${id}`),

  createProject: (project) =>
    request("/projects", {
      method: "POST",
      body: JSON.stringify(project)
    }),

  updateProject: (id, project) =>
    request(`/projects/${id}`, {
      method: "PUT",
      body: JSON.stringify(project)
    }),

  deleteProject: (id) =>
    request(`/projects/${id}`, {
      method: "DELETE"
    })
};