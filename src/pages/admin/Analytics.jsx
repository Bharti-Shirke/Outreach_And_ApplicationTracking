function Analytics() {

  return (
    <>
      <div className="page-heading">

        <div>
          <p className="page-eyebrow">
            IMPACT & ANALYTICS
          </p>

          <h1>Outreach Analytics</h1>

          <p>
            Understand how outreach converts into
            meaningful opportunities.
          </p>
        </div>

      </div>


      <div className="stats-grid">

        <div className="stat-card">
          <span>Reach → Lead</span>
          <h3>42.8%</h3>
        </div>

        <div className="stat-card">
          <span>Lead → Application</span>
          <h3>51.6%</h3>
        </div>

        <div className="stat-card">
          <span>Application → Selected</span>
          <h3>12.8%</h3>
        </div>

        <div className="stat-card">
          <span>Overall Conversion</span>
          <h3 className="teal-text">
            6.8%
          </h3>
        </div>

      </div>


      <section className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Student Conversion Funnel</h2>

            <p>
              Track the complete outreach journey.
            </p>
          </div>

        </div>


        <div className="funnel">

          <div className="funnel-step">
            <strong>4,250</strong>
            <span>Students Reached</span>
          </div>

          <div className="funnel-arrow">
            →
          </div>

          <div className="funnel-step">
            <strong>1,820</strong>
            <span>Leads</span>
          </div>

          <div className="funnel-arrow">
            →
          </div>

          <div className="funnel-step">
            <strong>940</strong>
            <span>Applications</span>
          </div>

          <div className="funnel-arrow">
            →
          </div>

          <div className="funnel-step selected-funnel">
            <strong>120</strong>
            <span>Selected</span>
          </div>

        </div>

      </section>


      <section className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Event Performance</h2>

            <p>
              Compare outreach effectiveness.
            </p>
          </div>

        </div>


        <div className="analytics-bars">

          <div className="analytics-row">
            <span>Women in Tech</span>
            <div className="bar">
              <div style={{ width: "82%" }}></div>
            </div>
            <strong>82%</strong>
          </div>

          <div className="analytics-row">
            <span>STEM Career Day</span>
            <div className="bar">
              <div style={{ width: "72%" }}></div>
            </div>
            <strong>72%</strong>
          </div>

          <div className="analytics-row">
            <span>Tech for Her</span>
            <div className="bar">
              <div style={{ width: "64%" }}></div>
            </div>
            <strong>64%</strong>
          </div>

          <div className="analytics-row">
            <span>Future Engineers</span>
            <div className="bar">
              <div style={{ width: "48%" }}></div>
            </div>
            <strong>48%</strong>
          </div>

        </div>

      </section>
    </>
  );
}

export default Analytics;