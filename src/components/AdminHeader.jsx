import React from "react";

function AdminHeader() {
  return (
    <header className="admin-header">
      <div className="header-title">
        Katalyst Outreach &amp; Application Tracking System
      </div>

      <div className="header-right">
        <button className="notification-button" type="button" aria-label="Notifications">
          🔔
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <small>admin@katalyst.org</small>
          </div>
          <span className="profile-arrow">▼</span>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
