import { useCallback, useEffect, useState } from "react";
import { codeSpaceApi } from "../services/codeSpaceApi";

const STORAGE_KEY = "codespace_projects";

const getLocalProjects = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const getErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Пайвастшавӣ ба Backend ноком шуд."
  );
};

export default function useCodeProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const updateLocalStorage = (list) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  };

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await codeSpaceApi.getProjects();

      const list = Array.isArray(result)
        ? result
        : Array.isArray(result?.projects)
          ? result.projects
          : [];

      setProjects(list);
      updateLocalStorage(list);
    } catch (err) {
      const saved = getLocalProjects();

      setProjects(saved);
      setError(
        `Backend дастрас нест: ${getErrorMessage(err)}`
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const saveProject = async (project) => {
    const isExistingProject =
      project.id && !String(project.id).startsWith("local-");

    const localProject = {
      ...project,
      id: project.id || `local-${Date.now()}`,
      updated_at: new Date().toISOString(),
    };

    try {
      let result;

      if (isExistingProject) {
        result = await codeSpaceApi.updateProject(
          project.id,
          project
        );
      } else {
        result = await codeSpaceApi.createProject(project);
      }

      const savedProject =
        result?.project ||
        result?.data?.project ||
        result;

      if (!savedProject?.id) {
        throw new Error(
          "Backend лоиҳаро нигоҳ дошт, аммо ID-и онро барнагардонд."
        );
      }

      const finalProject = {
        ...localProject,
        ...savedProject,
      };

      setProjects((current) => {
        const updated = [
          finalProject,
          ...current.filter(
            (item) => String(item.id) !== String(finalProject.id)
          ),
        ];

        updateLocalStorage(updated);
        return updated;
      });

      setError("");
      return finalProject;
    } catch (err) {
      const message = getErrorMessage(err);

      setError(
        `Лоиҳа ба Backend нигоҳ дошта нашуд. Нусхаи маҳаллӣ нигоҳ дошта шуд. Сабаб: ${message}`
      );

      setProjects((current) => {
        const updated = [
          localProject,
          ...current.filter(
            (item) => String(item.id) !== String(localProject.id)
          ),
        ];

        updateLocalStorage(updated);
        return updated;
      });

      return localProject;
    }
  };

  const deleteProject = async (id) => {
    const isLocalProject = String(id).startsWith("local-");

    try {
      if (!isLocalProject) {
        await codeSpaceApi.deleteProject(id);
      }

      setError("");
    } catch (err) {
      setError(
        `Лоиҳа аз Backend нест карда нашуд: ${getErrorMessage(err)}`
      );

      return false;
    }

    setProjects((current) => {
      const updated = current.filter(
        (item) => String(item.id) !== String(id)
      );

      updateLocalStorage(updated);
      return updated;
    });

    return true;
  };

  return {
    projects,
    loading,
    error,
    loadProjects,
    saveProject,
    deleteProject,
  };
}