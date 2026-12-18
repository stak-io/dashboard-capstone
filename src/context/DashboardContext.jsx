import { createContext, useContext, useEffect, useState } from "react";
const DashboardContext = createContext(null);
const initialProjects = [
  {
    id: 1,
    name: "Portfolio Website",
    category: "Web Development",
    progress: 85,
    status: "In Progress"
  },
  {
    id: 2,
    name: "Data Analysis",
    category: "Data Science",
    progress: 100,
    status: "Completed"
  },
  {
    id: 3,
    name: "UI Design Project",
    category: "Design",
    progress: 45,
    status: "In Progress"
  },
  {
    id: 4,
    name: "Research Assignment",
    category: "Research",
    progress: 20,
    status: "In Progress"
  }
];

const teamMembers = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Project Lead",
    initials: "AM",
    color: "purple"
  },
  {
    id: 2,
    name: "Sarah Wilson",
    role: "UI Designer",
    initials: "SW",
    color: "pink"
  },
  {
    id: 3,
    name: "James Cooper",
    role: "Developer",
    initials: "JC",
    color: "blue"
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Researcher",
    initials: "ED",
    color: "orange"
  }
];

export function DashboardProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const toggleProject = (id) => {
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (project.id !== id) return project;

        const completed = project.status !== "Completed";

        return {
          ...project,
          status: completed ? "Completed" : "In Progress",
          progress: completed ? 100 : 45
        };
      })
    );
  };

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  return (
    <DashboardContext.Provider
      value={{
        projects,
        teamMembers,
        loading,
        toggleProject,
        completedProjects
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboard must be used inside DashboardProvider"
    );
  }

  return context;
}
