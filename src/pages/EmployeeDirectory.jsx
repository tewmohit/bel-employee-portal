import { useState } from "react";
import "./EmployeeDirectory.css";

const employees = [
  { id: 1, name: "Asha Verma", role: "Software Engineer", department: "IT" },
  { id: 2, name: "Rohan Mehta", role: "HR Executive", department: "HR" },
  { id: 3, name: "Neha Singh", role: "Accountant", department: "Finance" },
  { id: 4, name: "Karan Joshi", role: "Design Engineer", department: "R&D" },
  { id: 5, name: "Priya Nair", role: "Test Engineer", department: "IT" },
  { id: 6, name: "Amit Rao", role: "Recruiter", department: "HR" },
];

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
          <div className="employee-card" key={employee.id}>
            <h3>{employee.name}</h3>
            <p>{employee.role}</p>
            <p>{employee.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeDirectory;