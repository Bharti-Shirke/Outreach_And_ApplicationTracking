import { Link } from "react-router-dom";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";

function AdminDashboard() {

  const events = [
    {
      name: "Women in Tech",
      college: "ABC Engineering College",
      reached: 380,
      applications: 140,
      selected: 21,
    },
    {
      name: "STEM Career Day",
      college: "XYZ College",
      reached: 620,
      applications: 185,
      selected: 25,
    },
    {
      name: "Tech for Her",
      college: "PQR Institute",
      reached: 450,
      applications: 120,
      selected: 18,
    },
    {
      name: "Future Engineers",
      college: "LMN College",
      reached: 310,
      applications: 85,
      selected: 12,
    },
  ];


  const applications = [
    {
      name: "Ananya Sharma",
      college: "ABC Engineering College",
      program: "STEM Leadership",
      status: "Under Review",
    },
    {
      name: "Priya Patil",
      college: "XYZ College",
      program: "Tech Scholars",
      status: "Shortlisted",
    },
    {
      name: "Sneha Kulkarni",
      college: "PQR Institute",
      program: "STEM Leadership",
      status: "Selected",
    },
    {
      name: "Aditi Joshi",
      college: "LMN College",
      program: "Tech Scholars",
      status: "Submitted",
    },
  ];


  return (
    <>

      <div className="page-heading">

        <div>
          <p className="page-eyebrow">
            ADMIN DASHBOARD
          </p>

          <h1>
            Good morning, Admin 👋
          </h1>

          <p>
            Here's what's happening with your
            outreach and applications.
          </p>
        </div>


        <Link
          to="/admin/outreach/create"
          className="primary-button"
        >
          + Create Outreach Event
        </Link>

      </div>


      {/* STATS */}

      <div className="stats-grid">

        <StatCard
          title="Students Reached"
          value="4,250"
          change="12.5%"
          icon="◉"
          type="navy"
        />

        <StatCard
          title="Total Leads"
          value="1,820"
          change="8.2%"
          icon="◎"
          type="yellow"
        />

        <StatCard
          title="Applications"
          value="940"
          change="14.7%"
          icon="▤"
          type="teal"
        />

        <StatCard
          title="Selected"
          value="120"
          change="6.4%"
          icon="✓"
          type="coral"
        />

      </div>


      <div className="dashboard-two-column">

        {/* OUTREACH */}

        <section className="dashboard-card">

          <div className="card-header">

            <div>
              <h2>Outreach Performance</h2>

              <p>
                Track how events convert students
                into applications.
              </p>
            </div>

            <Link
              to="/admin/outreach"
              className="text-button"
            >
              View all
            </Link>

          </div>


          <div className="table-container">

            <table>

              <thead>

                <tr>
                  <th>Event</th>
                  <th>Reached</th>
                  <th>Applications</th>
                  <th>Selected</th>
                </tr>

              </thead>


              <tbody>

                {events.map((event) => (

                  <tr key={event.name}>

                    <td>
                      <div className="event-cell">

                        <strong>
                          {event.name}
                        </strong>

                        <span>
                          {event.college}
                        </span>

                      </div>
                    </td>

                    <td>{event.reached}</td>

                    <td className="yellow-text">
                      {event.applications}
                    </td>

                    <td className="teal-text">
                      {event.selected}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </section>


        {/* CONVERSION */}

        <section className="dashboard-card">

          <div className="card-header">

            <div>
              <h2>Conversion</h2>

              <p>
                Outreach to selection
              </p>
            </div>

          </div>


          <div className="conversion-chart">

            <div className="conversion-inner">

              <strong>6.8%</strong>

              <span>
                Selection Rate
              </span>

            </div>

          </div>


          <div className="conversion-list">

            <div>
              <span>Students Reached</span>
              <strong>4,250</strong>
            </div>

            <div>
              <span>Applications</span>
              <strong>940</strong>
            </div>

            <div>
              <span>Selected</span>
              <strong className="teal-text">
                120
              </strong>
            </div>

          </div>

        </section>

      </div>


      {/* RECENT APPLICATIONS */}

      <section className="dashboard-card">

        <div className="card-header">

          <div>

            <h2>
              Recent Applications
            </h2>

            <p>
              Latest student applications requiring
              attention.
            </p>

          </div>

          <Link
            to="/admin/applications"
            className="text-button"
          >
            View all applications
          </Link>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>Student</th>
                <th>College</th>
                <th>Program</th>
                <th>Status</th>
              </tr>

            </thead>


            <tbody>

              {applications.map((application) => (

                <tr key={application.name}>

                  <td>

                    <div className="student-cell">

                      <div className="student-avatar">
                        {application.name[0]}
                      </div>

                      <strong>
                        {application.name}
                      </strong>

                    </div>

                  </td>

                  <td>
                    {application.college}
                  </td>

                  <td>
                    {application.program}
                  </td>

                  <td>
                    <StatusBadge
                      status={application.status}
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

export default AdminDashboard;