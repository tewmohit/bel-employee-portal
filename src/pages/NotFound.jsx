import { Link } from "react-router-dom";
import "./EmployeeDirectory.css";

function NotFound() {
  return (
    <div className="directory">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/">Back to Dashboard</Link>
    </div>
  );
}

export default NotFound;
