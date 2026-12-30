import { useEffect, useState } from "react";
import "./LeaveRequest.css";

const emptyForm = { type: "", from: "", to: "", reason: "" };

function LeaveRequest() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [requests, setRequests] = useState(() => JSON.parse(localStorage.getItem("leaveRequests") || "[]"));

  useEffect(() => {
    localStorage.setItem("leaveRequests", JSON.stringify(requests));
  }, [requests]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.type || !form.from || !form.to || !form.reason.trim()) {
      setError("Please fill all the fields.");
      return;
    }
    if (form.to < form.from) {
      setError("To date cannot be before From date.");
      return;
    }
    setRequests([...requests, { ...form, id: Date.now() }]);
    setForm(emptyForm);
    setError("");
  };

  return (
    <div className="lr-page">
      <h1>Leave Request</h1>
      <form className="lr-form" onSubmit={handleSubmit} noValidate>
        <label>
          Leave type
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="">Select</option>
            <option>Casual Leave</option>
            <option>Sick Leave</option>
            <option>Earned Leave</option>
          </select>
        </label>
        <label>
          From
          <input type="date" name="from" value={form.from} onChange={handleChange} />
        </label>
        <label>
          To
          <input type="date" name="to" value={form.to} onChange={handleChange} />
        </label>
        <label>
          Reason
          <textarea name="reason" rows="3" value={form.reason} onChange={handleChange} />
        </label>
        {error && <p className="lr-error">{error}</p>}
        <button type="submit">Submit</button>
      </form>

      {requests.length > 0 && <h2>My Requests</h2>}
      {requests.map((item) => (
        <div className="lr-item" key={item.id}>
          <strong>{item.type}</strong>
          <p>{item.from} to {item.to}</p>
          <p>{item.reason}</p>
        </div>
      ))}
    </div>
  );
}

export default LeaveRequest;
