function AdminSidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Outreach", icon: "◎" },
    { name: "Students", icon: "♙" },
    { name: "Applications", icon: "▤" },
    { name: "Analytics", icon: "▥" },
    { name: "Follow-ups", icon: "↻" },
  ];

  return (
    <aside className="admin-sidebar">

      <div className="sidebar-brand">
        <div className="sidebar-logo">K</div>
        <span>Katalyst</span>
      </div>

      <div className="sidebar-label">
        MAIN MENU
      </div>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={
              activePage === item.name
                ? "sidebar-item active"
                : "sidebar-item"
            }
            onClick={() => setActivePage(item.name)}
          >
            <span className="sidebar-icon">
              {item.icon}
            </span>

            {item.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">

        <button className="sidebar-item">
          <span className="sidebar-icon">⚙</span>
          Settings
        </button>

        <button className="sidebar-item logout">
          <span className="sidebar-icon">↪</span>
          Logout
        </button>

      </div>

    </aside>
  );
}

export default AdminSidebar;