import { Link } from "react-router-dom";
import { employees } from "../employees";
import "./Pages.css";

const departments = [...new Set(employees.map((e) => e.department))];

function OrgChart() {
  return (
    <div className="pg">
      <h1>Org Chart</h1>
      <div className="org-tree">
        <div className="org-box"><strong>Organisation</strong></div>
        <div className="org-row">
          {departments.map((department) => (
            <div className="org-box" key={department}>
              <strong>{department}</strong>
              {employees
                .filter((e) => e.department === department)
                .map((e) => (
                  <p key={e.id}><Link to={`/directory/${e.id}`}>{e.name}</Link></p>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrgChart;
