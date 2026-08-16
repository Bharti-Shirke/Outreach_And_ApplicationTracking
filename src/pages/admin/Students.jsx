function Students() {

  const students = [
    {
      name: "Ananya Sharma",
      college: "ABC Engineering College",
      event: "Women in Tech",
      interest: "Software Engineering",
      status: "Applied",
    },
    {
      name: "Priya Patil",
      college: "XYZ College",
      event: "STEM Career Day",
      interest: "Data Science",
      status: "Interested",
    },
    {
      name: "Sneha Kulkarni",
      college: "PQR Institute",
      event: "Tech for Her",
      interest: "AI / ML",
      status: "Selected",
    },
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">
            STUDENT MANAGEMENT
          </p>

          <h1>Students</h1>

          <p>
            Track students reached through outreach.
          </p>
        </div>
      </div>


      <div className="stats-grid">

        <div className="stat-card">
          <span>Total Students</span>
          <h3>4,250</h3>
        </div>

        <div className="stat-card">
          <span>New Leads</span>
          <h3>1,820</h3>
        </div>

        <div className="stat-card">
          <span>Interested</span>
          <h3>1,240</h3>
        </div>

        <div className="stat-card">
          <span>Applied</span>
          <h3>940</h3>
        </div>

      </div>


      <section className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Student Leads</h2>
            <p>
              Students captured through outreach events.
            </p>
          </div>
        </div>


        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Student</th>
                <th>College</th>
                <th>Outreach Event</th>
                <th>Interest</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.name}>

                  <td>
                    <div className="student-cell">

                      <div className="student-avatar">
                        {student.name[0]}
                      </div>

                      <strong>
                        {student.name}
                      </strong>

                    </div>
                  </td>

                  <td>{student.college}</td>

                  <td>{student.event}</td>

                  <td>{student.interest}</td>

                  <td>
                    <span className="status-badge selected">
                      {student.status}
                    </span>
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

export default Students;