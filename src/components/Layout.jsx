import { NavLink, Outlet } from "react-router-dom";
import { useDashboard } from "../context/DashboardContext";
import LoadingSkeleton from "./LoadingSkeleton";

export default function Layout() {
  const { loading } = useDashboard();

  const navigation = [
    { name: "Overview", path: "/", icon: "◫" },
    { name: "Projects", path: "/projects", icon: "▣" },
    { name: "Team", path: "/team", icon: "♧" }
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>StudySpace</span>
        </div>

        <p className="nav-label">MENU</p>

        <nav className="navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">JD</div>
          <div>
            <strong>Jordan Davis</strong>
            <span>Student Account</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-label">WORKSPACE</span>
            <h2>My Dashboard</h2>
          </div>

          <div className="topbar-right">
            <span className="online-dot"></span>
            <span>Workspace Active</span>
          </div>
        </header>

        <div className="page-content">
          {loading ? <LoadingSkeleton /> : <Outlet />}
        </div>
      </main>
    </div>
  );
}
