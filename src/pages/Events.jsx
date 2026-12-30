import { useEffect, useState } from "react";
import "./Pages.css";

const events = [
  { id: 1, title: "New Year Celebration", date: "2026-12-31", place: "Main Hall" },
  { id: 2, title: "Safety Training", date: "2027-01-08", place: "Room 204" },
  { id: 3, title: "Tech Talk on React", date: "2027-01-15", place: "Auditorium" },
  { id: 4, title: "Townhall", date: "2026-12-20", place: "Auditorium" },
  { id: 5, title: "Learning Week", date: "2026-12-15", place: "Training Centre" },
];

const today = new Date().toLocaleDateString("en-CA");

function Events() {
  const [tab, setTab] = useState("upcoming");
  const [search, setSearch] = useState("");
  const [joined, setJoined] = useState(() => JSON.parse(localStorage.getItem("joinedEvents") || "[]"));

  useEffect(() => {
    localStorage.setItem("joinedEvents", JSON.stringify(joined));
  }, [joined]);

  const toggle = (id) =>
    setJoined(joined.includes(id) ? joined.filter((x) => x !== id) : [...joined, id]);

  const results = events
    .filter((e) => (tab === "upcoming" ? e.date >= today : e.date < today))
    .filter((e) => e.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="pg">
      <h1>Events</h1>
      <div className="pg-tabs">
        {["upcoming", "past"].map((name) => (
          <button key={name} className={`pg-btn ${tab === name ? "on" : ""}`} onClick={() => setTab(name)}>
            {name === "upcoming" ? "Upcoming" : "Past"}
          </button>
        ))}
      </div>
      <input className="pg-input" placeholder="Search events" aria-label="Search events"
        value={search} onChange={(e) => setSearch(e.target.value)} />
      {results.length === 0 && <p>No events found.</p>}
      <div className="pg-grid">
        {results.map((event) => (
          <div className="pg-card" key={event.id}>
            <h3>{event.title}</h3>
            <p>{event.date}</p>
            <p>{event.place}</p>
            {tab === "upcoming" && (
              <button className={`pg-btn ${joined.includes(event.id) ? "on" : ""}`} onClick={() => toggle(event.id)}>
                {joined.includes(event.id) ? "Registered" : "Register"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;
