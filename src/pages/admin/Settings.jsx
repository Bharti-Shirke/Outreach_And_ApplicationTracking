function Settings() {

  return (
    <>
      <div className="page-heading">

        <div>
          <p className="page-eyebrow">
            ADMINISTRATION
          </p>

          <h1>Settings</h1>

          <p>
            Manage your Katalyst admin preferences.
          </p>
        </div>

      </div>


      <section className="dashboard-card settings-card">

        <h2>Organization Settings</h2>

        <div className="settings-row">
          <div>
            <strong>Organization Name</strong>
            <span>Katalyst</span>
          </div>

          <button className="secondary-button">
            Edit
          </button>
        </div>


        <div className="settings-row">
          <div>
            <strong>Admin Email</strong>
            <span>admin@katalyst.org</span>
          </div>

          <button className="secondary-button">
            Edit
          </button>
        </div>


        <div className="settings-row">
          <div>
            <strong>Notifications</strong>
            <span>
              Receive application and follow-up alerts
            </span>
          </div>

          <input
            type="checkbox"
            defaultChecked
          />
        </div>

      </section>
    </>
  );
}

export default Settings;