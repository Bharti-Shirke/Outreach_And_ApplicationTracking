import StatusBadge from "../../components/StatusBadge";

function Applications() {

  const applications = [
    {
      name: "Ananya Sharma",
      college: "ABC Engineering College",
      program: "STEM Leadership",
      date: "16 Aug 2026",
      status: "Under Review",
    },
    {
      name: "Priya Patil",
      college: "XYZ College",
      program: "Tech Scholars",
      date: "15 Aug 2026",
      status: "Shortlisted",
    },
    {
      name: "Sneha Kulkarni",
      college: "PQR Institute",
      program: "STEM Leadership",
      date: "14 Aug 2026",
      status: "Selected",
    },
    {
      name: "Aditi Joshi",
      college: "LMN College",
      program: "Tech Scholars",
      date: "13 Aug 2026",
      status: "Submitted",
    },
  ];

  return (
    <>
      <div className="page-heading">

        <div>
          <p className="page-eyebrow">
            APPLICATION MANAGEMENT
          </p>

          <h1>Applications</h1>

          <p>
            Review and track student applications.
          </p>
        </div>

      </div>


      <div className="stats-grid">

        <div className="stat-card">
          <span>Total Applications</span>
          <h3>940</h3>
        </div>

        <div className="stat-card">
          <span>Submitted</span>
          <h3>310</h3>
        </div>

        <div className="stat-card">
          <span>Under Review</span>
          <h3>380</h3>
        </div>

        <div className="stat-card">
          <span>Selected</span>
          <h3>120</h3>
        </div>

      </div>


      <section className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>All Applications</h2>
            <p>
              Manage the application pipeline.
            </p>
          </div>
        </div>


        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Student</th>
                <th>College</th>
                <th>Program</th>
                <th>Applied On</th>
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
                    {application.date}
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

export default Applications;