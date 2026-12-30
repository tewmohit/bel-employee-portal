import { useState } from "react";
import "./Pages.css";

const articles = [
  { id: 1, question: "How do I apply for leave?", answer: "Open Leave Request from the menu, fill the form and submit it." },
  { id: 2, question: "How do I reset my password?", answer: "Contact IT Support to reset your password." },
  { id: 3, question: "Where can I find a colleague?", answer: "Use the search box in the Employee Directory." },
  { id: 4, question: "How do I register for an event?", answer: "Open Events and click Register." },
];

function KnowledgeBase() {
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(null);
  const results = articles.filter((a) => a.question.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="pg">
      <h1>Knowledge Base</h1>
      <input className="pg-input" placeholder="Search questions" aria-label="Search questions"
        value={search} onChange={(e) => setSearch(e.target.value)} />
      {results.length === 0 && <p>No articles found.</p>}
      <div style={{ display: "grid", gap: 12 }}>
        {results.map((a) => (
          <div className="pg-card" key={a.id}>
            <button className="pg-btn" aria-expanded={openId === a.id}
              onClick={() => setOpenId(openId === a.id ? null : a.id)}>
              {a.question}
            </button>
            {openId === a.id && <p>{a.answer}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default KnowledgeBase;
