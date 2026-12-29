import { useState } from "react";
import "./EmployeeDirectory.css";

const announcements = [
  { id: 1, title: "Company Townhall", category: "Events", date: "20 Dec 2026", text: "Quarterly townhall with leadership." },
  { id: 2, title: "Work From Office Policy", category: "HR", date: "18 Dec 2026", text: "Updated office guidelines." },
  { id: 3, title: "Learning Week", category: "Events", date: "15 Dec 2026", text: "Sessions on new skills." },
  { id: 4, title: "Password Reset", category: "IT", date: "10 Dec 2026", text: "Please update your password." },
];

const categories = ["All", ...new Set(announcements.map((a) => a.category))];

function Announcements() {
  const [category, setCategory] = useState("All");
  const results = announcements.filter((a) => category === "All" || a.category === category);

  return (
    <div className="directory">
      <h1>Announcements</h1>
      <select className="directory-search" aria-label="Filter by category"
        value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
      <div className="news-list">
        {results.map((item) => (
          <div className="news-card" key={item.id}>
            <h3>{item.title}</h3>
            <small>{item.category} | {item.date}</small>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Announcements;
