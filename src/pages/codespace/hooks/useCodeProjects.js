
import { useCallback, useEffect, useState } from "react";
import { codeSpaceApi } from "../services/codeSpaceApi";

const getErrorMessage = (error) => {
  return (
    error?.message ||
    "Пайвастшавӣ ба Backend ноком шуд."
  );
};

export default function useCodeProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await codeSpaceApi.getProjects();

      if (!Array.isArray(result?.projects)) {
        throw new Error(
          "Формати маълумоти гирифташуда аз Backend нодуруст аст."
        );
      }

      setProjects(result.projects);
      return result.projects;
    } catch (err) {
      setProjects([]);
      setError(getErrorMessage(err));
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const saveProject = async (project) => {
    setError("");

    try {
      let result;

      const isExistingProject =
        project.id &&
        !String(project.id).startsWith("local-");

      if (isExistingProject) {
        result = await codeSpaceApi.updateProject(
          project.id,
          project
        );
      } else {
        result = await codeSpaceApi.createProject(project);
      }

      if (!result?.project?.id) {
        throw new Error(
          "Backend маълумоти сабтшудаи лоиҳаро барнагардонд."
        );
      }

      await loadProjects();

      return result.project;
    } catch (err) {
      setError(
        `Лоиҳа ба Backend сабт нашуд: ${getErrorMessage(err)}`
      );

      throw err;
    }
  };

  const deleteProject = async (id) => {
    setError("");

    try {
      await codeSpaceApi.deleteProject(id);

      await loadProjects();

      return true;
    } catch (err) {
      setError(
        `Лоиҳа аз Backend нест карда нашуд: ${getErrorMessage(err)}`
      );

      return false;
    }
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
