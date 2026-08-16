import React from "react";
import StatusBadge from "../../components/StatusBadge";

function FollowUps() {
  const followUps = [
    {
      id: 1,
      student: "Ananya Sharma",
      college: "ABC Engineering College",
      task: "Document Verification",
      dueDate: "Today, 5:00 PM",
      priority: "High",
      status: "Under Review",
    },
    {
      id: 2,
      student: "Priya Patil",
      college: "XYZ College",
      task: "Interview Scheduling",
      dueDate: "Tomorrow, 11:00 AM",
      priority: "Medium",
      status: "Shortlisted",
    },
    {
      id: 3,
      student: "Meera Nair",
      college: "DEF Institute",
      task: "Outreach Lead Call",
      dueDate: "19 Aug 2026",
      priority: "High",
      status: "Submitted",
    },
    {
      id: 4,
      student: "Kavya Patel",
      college: "GHI College",
      task: "Application Status Update",
      dueDate: "20 Aug 2026",
      priority: "Low",
      status: "Shortlisted",
    },
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">ACTION ITEMS &amp; REMINDERS</p>
          <h1>Follow-ups</h1>
          <p>Manage student follow-ups, pending reviews, and outreach tasks.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Pending Follow-ups</span>
          <h3>14</h3>
          <p style={{ color: "#E85D75", fontWeight: 800 }}>Requires attention</p>
        </div>

        <div className="stat-card">
          <span>Due Today</span>
          <h3>5</h3>
        </div>

        <div className="stat-card">
          <span>Completed This Week</span>
          <h3 className="teal-text">28</h3>
        </div>

        <div className="stat-card">
          <span>Avg. Response Time</span>
          <h3>1.2 Days</h3>
        </div>
      </div>

      <section className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Active Follow-up Tasks</h2>
            <p>Scheduled reminders for applicant follow-ups and queries.</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>College</th>
                <th>Action Required</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {followUps.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="student-cell">
                      <div className="student-avatar">{item.student[0]}</div>
                      <strong>{item.student}</strong>
                    </div>
                  </td>
                  <td>{item.college}</td>
                  <td>{item.task}</td>
                  <td>{item.dueDate}</td>
                  <td>
                    <strong
                      style={{
                        color:
                          item.priority === "High"
                            ? "#E85D75"
                            : item.priority === "Medium"
                            ? "#F2A93B"
                            : "#5B6472",
                      }}
                    >
                      {item.priority}
                    </strong>
                  </td>
                  <td>
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default FollowUps;
