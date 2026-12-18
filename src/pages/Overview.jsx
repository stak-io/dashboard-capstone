import { Link } from "react-router-dom";
import { useDashboard } from "../context/DashboardContext";

export default function Overview() {
  const {
    projects,
    teamMembers,
    completedProjects
  } = useDashboard();

  const totalProjects = projects.length;
  const progress = Math.round(
    (completedProjects / totalProjects) * 100
  );

  const stats = [
    {
      label: "Total Projects",
      value: totalProjects,
      icon: "▣",
      color: "purple"
    },
    {
      label: "Completed",
      value: completedProjects,
      icon: "✓",
      color: "green"
    },
    {
      label: "In Progress",
      value: totalProjects - completedProjects,
      icon: "◷",
      color: "orange"
    },
    {
      label: "Team Members",
      value: teamMembers.length,
      icon: "♧",
      color: "blue"
    }
  ];

  return (
    <>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Welcome back, Jordan!</h1>
          <p>Here's what's happening with your projects today.</p>
        </div>
        <Link to="/projects" className="primary-button">
          View Projects
        </Link>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>
            <p>{stat.label}</p>
            <h2>{stat.value}</h2>
          </div>
        ))}
      </section>

      <section className="content-card progress-card">
        <div className="section-heading">
          <div>
            <h2>Overall Progress</h2>
            <p>Your project completion overview</p>
          </div>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="progress-caption">
          {completedProjects} out of {totalProjects} projects completed
        </p>
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Recent Projects</h2>
            <p>Keep track of your latest work</p>
          </div>
          <Link to="/projects" className="text-link">
            View all
          </Link>
        </div>

        <div className="project-list">
          {projects.slice(0, 3).map((project) => (
            <div className="project-row" key={project.id}>
              <div className="project-info">
                <div className="project-symbol">P</div>
                <div>
                  <strong>{project.name}</strong>
                  <span>{project.category}</span>
                </div>
              </div>

              <div className="project-progress">
                <div className="small-progress">
                  <div
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <span>{project.progress}%</span>
              </div>

              <span
                className={`status ${
                  project.status === "Completed" ? "completed" : "ongoing"
                }`}
              >
                {project.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
