import { useState } from "react";
import "./EmployeeDirectory.css";

const announcements = [
  { id: 1, title: "Company Townhall", category: "Events", date: "20 Dec 2026", text: "Quarterly townhall with leadership." },
  { id: 2, title: "Work From Office Policy", category: "HR", date: "18 Dec 2026", text: "Updated office guidelines." },
  { id: 3, title: "Learning Week", category: "Events", date: "15 Dec 2026", text: "Sessions on new skills." },
  { id: 4, title: "Password Reset", category: "IT", date: "10 Dec 2026", text: "Please update your password." },
];

const categories = ["All", ...new Set(announcements.map((a) => a.category))];
const latestId = announcements[0].id;

function Announcements() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const text = search.trim().toLowerCase();

  const results = announcements.filter(
    (a) => (category === "All" || a.category === category) && a.title.toLowerCase().includes(text)
  );

  return (
    <div className="directory">
      <h1>Announcements</h1>
      <input className="directory-search" placeholder="Search by title" aria-label="Search announcements"
        value={search} onChange={(e) => setSearch(e.target.value)} />
      <select className="directory-search" aria-label="Filter by category"
        value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
      {results.length === 0 && <p>No announcements found.</p>}
      <div className="news-list">
        {results.map((item) => (
          <div className="news-card" key={item.id}
            style={item.id === latestId ? { borderColor: "#2f55b0", borderWidth: 2 } : undefined}>
            <h3>{item.title} {item.id === latestId && <span className="emp-badge">New</span>}</h3>
            <small>{item.category} | {item.date}</small>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Announcements;
