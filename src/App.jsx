import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";

import AdminLayout from "./components/AdminLayout";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Outreach from "./pages/admin/Outreach";
import CreateEvent from "./pages/admin/CreateEvent";
import Students from "./pages/admin/Students";
import Applications from "./pages/admin/Applications";
import Analytics from "./pages/admin/Analytics";
import FollowUps from "./pages/admin/FollowUps";
import Settings from "./pages/admin/Settings";

import "./App.css";

function App() {
  return (
    <Routes>

      {/* LOGIN */}
      <Route path="/" element={<Login />} />

      {/* ADMIN */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboard />} />

        <Route path="outreach" element={<Outreach />} />

        <Route
          path="outreach/create"
          element={<CreateEvent />}
        />

        <Route path="students" element={<Students />} />

        <Route
          path="applications"
          element={<Applications />}
        />

        <Route path="analytics" element={<Analytics />} />

        <Route path="follow-ups" element={<FollowUps />} />

        <Route path="settings" element={<Settings />} />
      </Route>

      {/* FALLBACK */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;