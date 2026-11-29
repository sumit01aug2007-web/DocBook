
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";

export default function Dashboard() {
  const { user, accessToken, logout } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [report, setReport] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const authHeaders = {
    Authorization: `Bearer ${accessToken}`,
  };

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      if (user.role === "patient") {
        const [doctorData, appointmentData] = await Promise.all([
          apiRequest("/doctors"),
          apiRequest("/appointments/my-appointments", {
            headers: authHeaders,
          }),
        ]);

        setDoctors(doctorData.doctors || []);
        setAppointments(appointmentData.appointments || []);
      }

      if (user.role === "doctor") {
        const data = await apiRequest(
          "/appointments/doctor-appointments",
          { headers: authHeaders }
        );

        setAppointments(data.appointments || []);
      }

      if (user.role === "admin") {
        const data = await apiRequest(
          "/appointments/statistics",
          { headers: authHeaders }
        );

        setReport(data.report || []);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && accessToken) loadDashboard();
  }, [user, accessToken]);

  const bookAppointment = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await apiRequest("/appointments", {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          doctorId: selectedDoctor,
          appointmentDate: date,
          appointmentTime: time,
          reason,
        }),
      });

      setMessage("Appointment booked successfully!");
      setSelectedDoctor("");
      setDate("");
      setTime("");
      setReason("");

      await loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await apiRequest(`/appointments/${id}/cancel`, {
        method: "PATCH",
        headers: authHeaders,
      });

      setMessage("Appointment cancelled successfully!");
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDate = (value) =>
    new Date(value).toLocaleDateString("en-IN");

  if (loading) {
    return <section className="card">Loading dashboard...</section>;
  }

  return (
    <section className="card" style={{ maxWidth: "950px", width: "100%" }}>
      <p className="eyebrow">DOCBOOK DASHBOARD</p>

      <h1>Welcome, {user?.name}</h1>

      <p className="muted">
        Signed in as <strong>{user?.role}</strong>
      </p>

      <p><strong>Email:</strong> {user?.email}</p>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <hr />

      {/* PATIENT DASHBOARD */}
      {user?.role === "patient" && (
        <>
          <h2>Find a Doctor</h2>

          {doctors.length === 0 ? (
            <p className="muted">No doctors available right now.</p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {doctors.map((doctor) => (
                <div
                  key={doctor._id}
                  style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "10px" }}
                >
                  <h3>{doctor.userId?.name || "Doctor"}</h3>
                  <p>{doctor.specialization}</p>
                  <p>{doctor.qualification}</p>
                  <p>Experience: {doctor.experience} years</p>
                  <p>Consultation Fee: ₹{doctor.consultationFee}</p>
                  <p>Available: {doctor.availableDays?.join(", ")}</p>

                  <button
                    onClick={() => setSelectedDoctor(doctor._id)}
                  >
                    Book Appointment
                  </button>
                </div>
              ))}
            </div>
          )}

          {selectedDoctor && (
            <>
              <hr />
              <h2>Book Your Appointment</h2>

              <form onSubmit={bookAppointment}>
                <label>Appointment Date</label>
                <input
                  type="date"
                  value={date}
                  min={new Date().toLocaleDateString("en-CA")}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />

                <label>Appointment Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />

                <label>Reason for Visit</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter your reason for visiting"
                  required
                />

                <button type="submit">Confirm Booking</button>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setSelectedDoctor("")}
                >
                  Cancel
                </button>
              </form>
            </>
          )}

          <hr />
          <h2>My Appointments</h2>

          {appointments.length === 0 ? (
            <p className="muted">You have no appointments yet.</p>
          ) : (
            appointments.map((appointment) => (
              <div
                key={appointment._id}
                style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "12px", borderRadius: "10px" }}
              >
                <h3>{appointment.doctorId?.userId?.name || "Doctor"}</h3>
                <p>Date: {formatDate(appointment.appointmentDate)}</p>
                <p>Time: {appointment.appointmentTime}</p>
                <p>Reason: {appointment.reason}</p>
                <p>Status: <strong>{appointment.status}</strong></p>

                {["pending", "confirmed"].includes(appointment.status) && (
                  <button
                    className="secondary"
                    onClick={() => cancelAppointment(appointment._id)}
                  >
                    Cancel Appointment
                  </button>
                )}
              </div>
            ))
          )}
        </>
      )}

      {/* DOCTOR DASHBOARD */}
      {user?.role === "doctor" && (
        <>
          <h2>My Appointments</h2>

          {appointments.length === 0 ? (
            <p className="muted">No appointments found.</p>
          ) : (
            appointments.map((appointment) => (
              <div
                key={appointment._id}
                style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "12px", borderRadius: "10px" }}
              >
                <h3>{appointment.patientId?.name}</h3>
                <p>Email: {appointment.patientId?.email}</p>
                <p>Date: {formatDate(appointment.appointmentDate)}</p>
                <p>Time: {appointment.appointmentTime}</p>
                <p>Reason: {appointment.reason}</p>
                <p>Status: <strong>{appointment.status}</strong></p>
              </div>
            ))
          )}
        </>
      )}

      {/* ADMIN DASHBOARD */}
      {user?.role === "admin" && (
        <>
          <h2>Monthly Appointment Report</h2>

          {report.length === 0 ? (
            <p className="muted">
              No appointments found for this month.
            </p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th>Doctor</th>
                    <th>Specialization</th>
                    <th>Total Appointments</th>
                    <th>Cancelled</th>
                    <th>Cancellation Rate</th>
                  </tr>
                </thead>

                <tbody>
                  {report.map((item, index) => (
                    <tr key={index}>
                      <td>{item.doctorName}</td>
                      <td>{item.specialization}</td>
                      <td>{item.totalAppointments}</td>
                      <td>{item.cancelledAppointments}</td>
                      <td>{item.cancellationRate.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <hr />

      <button className="secondary" onClick={loadDashboard}>
        Refresh Dashboard
      </button>

      <button className="secondary" onClick={logout}>
        Logout
      </button>
    </section>
  );
}
