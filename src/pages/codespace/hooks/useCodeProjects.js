
import { useCallback, useEffect, useState } from "react";
import { codeSpaceApi } from "../services/codeSpaceApi";

const STORAGE_KEY = "codespace_projects";

export default function useCodeProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await codeSpaceApi.getProjects();
      const list = Array.isArray(result) ? result : result.projects || [];
      setProjects(list);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setProjects(saved);
      setError("Backend дастрас нест. Маълумоти маҳаллӣ истифода мешавад.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const saveProject = async (project) => {
    const localProject = {
      ...project,
      id: project.id || `local-${Date.now()}`,
      updatedAt: new Date().toISOString()
    };

    try {
      if (project.id && !String(project.id).startsWith("local-")) {
        await codeSpaceApi.updateProject(project.id, project);
      } else {
        const result = await codeSpaceApi.createProject(project);
        if (result.project) {
          localProject.id = result.project.id;
        } else if (result.id) {
          localProject.id = result.id;
        }
      }
    } catch {
      setError("Лоиҳа дар браузер нигоҳ дошта шуд.");
    }

    setProjects((current) => {
      const updated = [
        localProject,
        ...current.filter((item) => item.id !== localProject.id)
      ];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    return localProject;
  };

  const deleteProject = async (id) => {
    try {
      if (!String(id).startsWith("local-")) {
        await codeSpaceApi.deleteProject(id);
      }
    } catch {
      setError("Лоиҳа танҳо аз рӯйхати маҳаллӣ нест карда шуд.");
    }

    setProjects((current) => {
      const updated = current.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return {
    projects,
    loading,
    error,
    loadProjects,
    saveProject,
    deleteProject
  };
}