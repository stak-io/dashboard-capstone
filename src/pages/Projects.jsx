import { useDashboard } from "../context/DashboardContext";

export default function Projects() {
  const { projects, toggleProject } = useDashboard();

  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">WORKSPACE</p>
        <h1>My Projects</h1>
        <p>Manage your projects and track your progress.</p>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">▣</div>
          <p>Total Projects</p>
          <h2>{projects.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <p>Completed Projects</p>
          <h2>
            {projects.filter((p) => p.status === "Completed").length}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">◷</div>
          <p>Ongoing Projects</p>
          <h2>
            {projects.filter((p) => p.status !== "Completed").length}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">%</div>
          <p>Average Progress</p>
          <h2>
            {Math.round(
              projects.reduce((sum, p) => sum + p.progress, 0) /
                projects.length
            )}%
          </h2>
        </div>
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>All Projects</h2>
            <p>Update your project completion status.</p>
          </div>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <div className="project-row project-page-row" key={project.id}>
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

              <button
                className="secondary-button"
                onClick={() => toggleProject(project.id)}
              >
                {project.status === "Completed" ? "Reopen" : "Complete"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
