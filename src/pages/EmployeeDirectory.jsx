import { useState } from "react";
import "./EmployeeDirectory.css";

const employees = [
  { id: 1, name: "Asha Verma", role: "Software Engineer", department: "IT" },
  { id: 2, name: "Rohan Mehta", role: "HR Executive", department: "HR" },
  { id: 3, name: "Neha Singh", role: "Accountant", department: "Finance" },
  { id: 4, name: "Karan Joshi", role: "Design Engineer", department: "R&D" },
];

function EmployeeDirectory() {
  const [search, setSearch] = useState("");
  const text = search.trim().toLowerCase();

  const results = employees.filter(
    (employee) =>
      employee.name.toLowerCase().includes(text) ||
      employee.department.toLowerCase().includes(text)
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