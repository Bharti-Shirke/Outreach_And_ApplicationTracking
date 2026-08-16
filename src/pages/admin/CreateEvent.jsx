import { useState } from "react";
import { Link } from "react-router-dom";

function CreateEvent() {

  const [created, setCreated] = useState(false);

  const [form, setForm] = useState({
    name: "",
    college: "",
    location: "",
    date: "",
    time: "",
    program: "",
    expectedStudents: "",
    description: "",
  });


  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    setCreated(true);

  };


  if (created) {

    return (
      <section className="dashboard-card success-page">

        <div className="success-icon">
          ✓
        </div>

        <p className="page-eyebrow">
          EVENT CREATED
        </p>

        <h1>
          Outreach event created successfully!
        </h1>

        <p>
          Students can now register through the
          event registration link.
        </p>

        <div className="event-link-box">

          <strong>
            Registration Link
          </strong>

          <span>
            katalyst.org/register/women-in-tech
          </span>

        </div>

        <div className="event-actions">

          <button
            className="primary-button"
            onClick={() => setCreated(false)}
          >
            Create Another Event
          </button>

          <Link
            to="/admin/outreach"
            className="secondary-button"
          >
            Back to Outreach
          </Link>

        </div>

      </section>
    );

  }


  return (
    <>

      <div className="page-heading">

        <div>

          <p className="page-eyebrow">
            OUTREACH
          </p>

          <h1>
            Create Outreach Event
          </h1>

          <p>
            Create an event and generate a unique
            registration link.
          </p>

        </div>

      </div>


      <form
        className="dashboard-card event-form"
        onSubmit={handleSubmit}
      >

        <h2>Event Information</h2>

        <div className="form-grid">

          <div className="dashboard-form-group">

            <label>Event Name</label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Women in Tech"
              required
            />

          </div>


          <div className="dashboard-form-group">

            <label>College</label>

            <input
              name="college"
              value={form.college}
              onChange={handleChange}
              placeholder="College name"
              required
            />

          </div>


          <div className="dashboard-form-group">

            <label>Location</label>

            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Event location"
              required
            />

          </div>


          <div className="dashboard-form-group">

            <label>Program</label>

            <select
              name="program"
              value={form.program}
              onChange={handleChange}
              required
            >

              <option value="">
                Select program
              </option>

              <option>
                STEM Leadership
              </option>

              <option>
                Tech Scholars
              </option>

              <option>
                Career Readiness
              </option>

            </select>

          </div>


          <div className="dashboard-form-group">

            <label>Date</label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />

          </div>


          <div className="dashboard-form-group">

            <label>Time</label>

            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            />

          </div>


          <div className="dashboard-form-group">

            <label>Expected Students</label>

            <input
              type="number"
              name="expectedStudents"
              value={form.expectedStudents}
              onChange={handleChange}
              placeholder="e.g. 200"
            />

          </div>

        </div>


        <div className="dashboard-form-group">

          <label>Description</label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the outreach event..."
            rows="5"
          />

        </div>


        <div className="form-actions">

          <Link
            to="/admin/outreach"
            className="secondary-button"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="primary-button"
          >
            Create Event →
          </button>

        </div>

      </form>

    </>
  );
}

export default CreateEvent;