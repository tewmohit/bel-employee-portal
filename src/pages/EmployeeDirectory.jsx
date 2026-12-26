import { useState } from "react";
import { Link } from "react-router-dom";
import { employees, getInitials, getEmail } from "../employees";
import "./EmployeeDirectory.css";

const departments = ["All", ...new Set(employees.map((e) => e.department))];

function EmployeeDirectory() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const text = search.trim().toLowerCase();

  const results = employees.filter(
    (employee) =>
      (department === "All" || employee.department === department) &&
      (employee.name.toLowerCase().includes(text) ||
        employee.department.toLowerCase().includes(text))
  );

  return (
    <div className="directory">
      <h1>Employee Directory</h1>

      <input
        className="directory-search"
        type="text"
        placeholder="Search by name or department"
        aria-label="Search employees"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="directory-search"
        aria-label="Filter by department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        {departments.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>

      {results.length === 0 && <p>No employees found.</p>}

      <div className="directory-grid">
        {results.map((employee) => (
          <Link
            key={employee.id}
            to={`/directory/${employee.id}`}
            className="employee-card"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            <div className="avatar">{getInitials(employee.name)}</div>
            <h3>{employee.name}</h3>
            <p>{employee.role}</p>
            <span className="badge">{employee.department}</span>
            <small>{getEmail(employee.name)}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default EmployeeDirectory;
