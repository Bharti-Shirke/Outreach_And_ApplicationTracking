import { Link } from "react-router-dom";
import StatusBadge from "../../components/StatusBadge";

function Outreach() {

  const events = [
    {
      name: "Women in Tech",
      college: "ABC Engineering College",
      date: "18 Aug 2026",
      reached: 380,
      applications: 140,
      status: "Active",
    },
    {
      name: "STEM Career Day",
      college: "XYZ College",
      date: "20 Aug 2026",
      reached: 620,
      applications: 185,
      status: "Active",
    },
    {
      name: "Tech for Her",
      college: "PQR Institute",
      date: "12 Aug 2026",
      reached: 450,
      applications: 120,
      status: "Completed",
    },
  ];

  return (
    <>
      <div className="page-heading">

        <div>
          <p className="page-eyebrow">
            OUTREACH MANAGEMENT
          </p>

          <h1>Outreach Events</h1>

          <p>
            Manage events and track student engagement.
          </p>
        </div>

        <Link
          to="/admin/outreach/create"
          className="primary-button"
        >
          + Create Outreach Event
        </Link>

      </div>


      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Total Events</span>
          </div>

          <h3>24</h3>

          <p>All outreach events</p>
        </div>


        <div className="stat-card">
          <div className="stat-card-top">
            <span>Active Events</span>
          </div>

          <h3>18</h3>

          <p className="teal-text">
            Currently running
          </p>
        </div>


        <div className="stat-card">
          <div className="stat-card-top">
            <span>Students Reached</span>
          </div>

          <h3>4,250</h3>

          <p>Across all events</p>
        </div>


        <div className="stat-card">
          <div className="stat-card-top">
            <span>Applications</span>
          </div>

          <h3>940</h3>

          <p>Generated from outreach</p>
        </div>

      </div>


      <section className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>All Outreach Events</h2>

            <p>
              Track the performance of every event.
            </p>
          </div>

        </div>


        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Event</th>
                <th>College</th>
                <th>Date</th>
                <th>Reached</th>
                <th>Applications</th>
                <th>Status</th>
              </tr>
            </thead>


            <tbody>

              {events.map((event) => (

                <tr key={event.name}>

                  <td>
                    <strong>
                      {event.name}
                    </strong>
                  </td>

                  <td>{event.college}</td>

                  <td>{event.date}</td>

                  <td>{event.reached}</td>

                  <td className="yellow-text">
                    {event.applications}
                  </td>

                  <td>
                    <StatusBadge
                      status={event.status}
                    />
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

export default Outreach;