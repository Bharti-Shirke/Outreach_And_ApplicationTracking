import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

function AdminLayout() {
  return (
    <div className="admin-layout">

      <AdminSidebar />

      <div className="admin-content">

        <AdminHeader />

        <main className="admin-page">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
