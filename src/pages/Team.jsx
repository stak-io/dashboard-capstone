import { useDashboard } from "../context/DashboardContext";

export default function Team() {
  const { teamMembers } = useDashboard();

  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">COLLABORATION</p>
        <h1>Our Team</h1>
        <p>Meet the people working together on your projects.</p>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">♧</div>
          <p>Total Members</p>
          <h2>{teamMembers.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <p>Active Members</p>
          <h2>{teamMembers.length}</h2>
        </div>
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Team Members</h2>
            <p>Everyone involved in the workspace.</p>
          </div>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div className="team-card" key={member.id}>
              <div className={`team-avatar ${member.color}`}>
                {member.initials}
              </div>

              <h3>{member.name}</h3>
              <p>{member.role}</p>

              <span className="member-status">
                <span className="online-dot"></span>
                Active
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
