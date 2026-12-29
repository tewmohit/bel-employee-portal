import { Link, useParams } from "react-router-dom";
import { employees, getInitials, getEmail } from "../employees";
import "./EmployeeDirectory.css";

function EmployeeProfile() {
  const { id } = useParams();
  const employee = employees.find((e) => e.id === Number(id));

  if (!employee) {
    return (
      <div className="directory">
        <p>Employee not found.</p>
        <Link to="/directory">Back to Directory</Link>
      </div>
    );
  }

  const email = getEmail(employee.name);

  return (
    <div className="directory">
      <p style={{ marginBottom: 16 }}>
        <Link to="/directory">← Back to Directory</Link>
      </p>

      <div className="employee-card" style={{ maxWidth: 420, margin: "0 auto" }}>
        <div className="emp-avatar">{getInitials(employee.name)}</div>
        <h1>{employee.name}</h1>
        <p>{employee.role}</p>
        <span className="emp-badge">{employee.department}</span>
        <p>Location: {employee.location}</p>
        <p>Joined: {employee.joined}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </div>
  );
}

export default EmployeeProfile;
