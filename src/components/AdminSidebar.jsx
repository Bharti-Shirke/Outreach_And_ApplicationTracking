import { NavLink } from "react-router-dom";

function AdminSidebar() {
  const menuItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: "▦",
    },
    {
      label: "Outreach",
      path: "/admin/outreach",
      icon: "◎",
    },
    {
      label: "Students",
      path: "/admin/students",
      icon: "♙",
    },
    {
      label: "Applications",
      path: "/admin/applications",
      icon: "▤",
    },
    {
      label: "Analytics",
      path: "/admin/analytics",
      icon: "▥",
    },
    {
      label: "Follow-ups",
      path: "/admin/follow-ups",
      icon: "↻",
    },
  ];

  return (
    <aside className="admin-sidebar">

      <div className="sidebar-brand">

        <div className="sidebar-logo">
          K
        </div>

        <span>Katalyst</span>

      </div>


      <p className="sidebar-section-title">
        MAIN MENU
      </p>


      <nav className="sidebar-nav">

        {menuItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${
                isActive ? "active" : ""
              }`
            }
          >

            <span className="sidebar-icon">
              {item.icon}
            </span>

            <span>
              {item.label}
            </span>

          </NavLink>

        ))}

      </nav>


      <div className="sidebar-bottom">

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `sidebar-link ${
              isActive ? "active" : ""
            }`
          }
        >
          <span className="sidebar-icon">
            ⚙
          </span>

          Settings
        </NavLink>


        <NavLink
          to="/"
          className="sidebar-link logout-link"
        >
          <span className="sidebar-icon">
            ↪
          </span>

          Logout
        </NavLink>

      </div>

    </aside>
  );
}

export default AdminSidebar;