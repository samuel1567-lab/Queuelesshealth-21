
import "./healthrecords.css";
import { addNotification } from "./notificationUtils";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HealthRecordspage() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("queuelessCurrentUser") || "null"
  );

  const [records, setRecords] = useState(() => {
    const savedRecords = JSON.parse(
      localStorage.getItem("queuelessHealthRecords") || "[]"
    );

    return savedRecords.filter(
      (record) => record.email === user?.email
    );
  });

  const [formData, setFormData] = useState({
    title: "",
    type: "General Checkup",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Save a new health record
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please log in to add a health record.");
      navigate("/login");
      return;
    }

    const newRecord = {
      id: Date.now(),
      email: user.email,
      title: formData.title,
      type: formData.type,
      date: formData.date,
      description: formData.description,
    };

    const allRecords = JSON.parse(
      localStorage.getItem("queuelessHealthRecords") || "[]"
    );

    const updatedRecords = [...allRecords, newRecord];

    localStorage.setItem(
      "queuelessHealthRecords",
      JSON.stringify(updatedRecords)
    );

    // Send notification after saving
    addNotification(
      user.email,
      "Health Record Added",
      `Your health record "${formData.title}" was saved successfully.`,
      "health"
    );

    setRecords((previousRecords) => [
      ...previousRecords,
      newRecord,
    ]);

    setFormData({
      title: "",
      type: "General Checkup",
      date: "",
      description: "",
    });

    alert("Health record saved successfully!");
  };

  // Delete a health record
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this health record?"
    );

    if (!confirmed) return;

    const allRecords = JSON.parse(
      localStorage.getItem("queuelessHealthRecords") || "[]"
    );

    const updatedRecords = allRecords.filter(
      (record) => record.id !== id
    );

    localStorage.setItem(
      "queuelessHealthRecords",
      JSON.stringify(updatedRecords)
    );

    setRecords(
      updatedRecords.filter(
        (record) => record.email === user?.email
      )
    );
  };

  return (
    <div className="records-page">
      <header className="records-navbar">
        <h2>♥ QueueLess</h2>

        <button onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </header>

      <main className="records-container">
        <section className="records-heading">
          <span>YOUR HEALTH INFORMATION</span>
          <h1>Health Records</h1>
          <p>
            Keep your health information organized in one place.
          </p>
        </section>

        <section className="record-form-card">
          <h2>+ Add a Health Record</h2>

          <form onSubmit={handleSubmit}>
            <div className="record-form-grid">
              <div className="record-field">
                <label>Record Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Blood Test Results"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="record-field">
                <label>Record Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option>General Checkup</option>
                  <option>Laboratory Test</option>
                  <option>Prescription</option>
                  <option>Medical Report</option>
                  <option>Vaccination</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="record-field">
                <label>Record Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="record-field record-full">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Enter details about this record..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="save-record-button"
            >
              Save Health Record
            </button>
          </form>
        </section>

        <section className="saved-records">
          <div className="saved-records-heading">
            <div>
              <span>YOUR MEDICAL HISTORY</span>
              <h2>Saved Records</h2>
            </div>

            <strong>{records.length} Records</strong>
          </div>

          {records.length === 0 ? (
            <div className="records-empty">
              <span>📋</span>
              <h3>No health records yet</h3>
              <p>Records you add will appear here.</p>
            </div>
          ) : (
            <div className="records-list">
              {records.map((record) => (
                <article
                  className="record-item"
                  key={record.id}
                >
                  <div className="record-icon">📄</div>

                  <div className="record-details">
                    <h3>{record.title}</h3>
                    <span>{record.type}</span>

                    <p>
                      {new Date(
                        record.date + "T00:00:00"
                      ).toLocaleDateString("en-NG", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>

                    <p>{record.description}</p>
                  </div>

                  <button
                    className="delete-record-button"
                    onClick={() => handleDelete(record.id)}
                  >
                    Delete
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default HealthRecordspage;
