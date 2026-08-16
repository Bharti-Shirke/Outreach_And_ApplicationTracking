import React from "react";

function StatusBadge({ status }) {
  if (!status) return null;

  const getStatusClass = (s) => {
    const lower = s.toLowerCase().trim().replace(/\s+/g, "-");
    if (lower === "under-review") return "under-review";
    if (lower === "shortlisted") return "shortlisted";
    if (lower === "selected" || lower === "active") return "selected";
    if (lower === "submitted" || lower === "applied" || lower === "completed") return "submitted";
    return lower;
  };

  return (
    <span className={`status-badge ${getStatusClass(status)}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
