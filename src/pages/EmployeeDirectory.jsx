import "./EmployeeDirectory.css";

const employees = [
  { id: 1, name: "Asha Verma", role: "Software Engineer", department: "IT" },
  { id: 2, name: "Rohan Mehta", role: "HR Executive", department: "HR" },
  { id: 3, name: "Neha Singh", role: "Accountant", department: "Finance" },
  { id: 4, name: "Karan Joshi", role: "Design Engineer", department: "R&D" },
];

function EmployeeDirectory() {
  return (
    <div className="directory">
      <h1>Employee Directory</h1>
      <div className="directory-grid">
        {employees.map((employee) => (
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
