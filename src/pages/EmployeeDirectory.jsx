import { useState } from "react";
import { Link } from "react-router-dom";
import { employees, getInitials, getEmail } from "../employees";
import "./EmployeeDirectory.css";

const departments = ["All", ...new Set(employees.map((e) => e.department))];

function EmployeeDirectory() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [order, setOrder] = useState("az");
  const text = search.trim().toLowerCase();

  const results = employees
    .filter(
      (e) =>
        (department === "All" || e.department === department) &&
        (e.name.toLowerCase().includes(text) || e.department.toLowerCase().includes(text))
    )
    .sort((a, b) =>
      order === "az" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );

  return (
    <div className="directory">
      <h1>Employee Directory</h1>
      <input className="directory-search" placeholder="Search by name or department"
        aria-label="Search employees" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select className="directory-search" aria-label="Filter by department"
        value={department} onChange={(e) => setDepartment(e.target.value)}>
        {departments.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
      <select className="directory-search" aria-label="Sort by name"
        value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="az">Name: A to Z</option>
        <option value="za">Name: Z to A</option>
      </select>
      <p style={{ marginBottom: 16 }}>Showing {results.length} of {employees.length} employees</p>
      {results.length === 0 && <p>No employees found.</p>}
      <div className="directory-grid">
        {results.map((employee) => (
          <Link key={employee.id} to={`/directory/${employee.id}`} className="employee-card"
            style={{ color: "inherit", textDecoration: "none" }}>
            <div className="emp-avatar">{getInitials(employee.name)}</div>
            <h3>{employee.name}</h3>
            <p>{employee.role}</p>
            <span className="emp-badge">{employee.department}</span>
            <small>{getEmail(employee.name)}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default EmployeeDirectory;
