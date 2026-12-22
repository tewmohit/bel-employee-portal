import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  User,
  Network,
  BookOpen,
  Megaphone,
  CalendarCheck,
  BarChart3,
  Bell,
  ChevronDown,
  ChevronLeft,
  FileText,
  Calendar,
  Headphones,
  SquarePlus,
  GraduationCap,
  Bot,
  Plus,
  Cake,
  X,
  Menu,
} from "lucide-react";
import "./App.css";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Employee Directory", icon: User },
  { label: "Omg Chart", icon: Network },
  { label: "Knowledge Base", icon: BookOpen },
  { label: "Announcements", icon: Megaphone },
  { label: "Events", icon: CalendarCheck },
  { label: "Sentiment Analytics", icon: BarChart3 },
];

const quickLinks = [
  { label: "HR Policies", icon: FileText },
  { label: "Leave Portal", icon: Calendar },
  { label: "IT Support", icon: Headphones },
  { label: "Raise a Request", icon: SquarePlus },
];

const announcements = [
  {
    title: "Company Townhall - April 25",
    desc: "Join us for the quarterly townhall with leadership",
    date: "Dec 20, 2026",
    icon: Megaphone,
    tone: "blue",
  },
  {
    title: "New Work From Office Policy",
    desc: "Updated WFO guidelines effective May 1",
    date: "Dec 20, 2026",
    icon: FileText,
    tone: "green",
  },
  {
    title: "Learning & Development Week",
    desc: "A week of workshops, sessions and certifications",
    date: "Dec 20, 2026",
    icon: GraduationCap,
    tone: "pink",
  },
];

const events = [
  { month: "Dec", day: "24", title: "Tech Talk: GenAI at Work", time: "2:00 PM - 3:00 PM (Virtual)" },
  { month: "Dec", day: "26", title: "Wellness Session", time: "11:00 Am - 12:00 PM (Auditorium)" },
  { month: "Dec", day: "28", title: "Tech Talk: GenAI at Work", time: "11:00 AM - 12:00 PM (Virtual)" },
];

const birthdays = [
  { name: "Sameera", tone: "dark" },
  { name: "Ashmitha", tone: "warm" },
  { name: "Dimple", tone: "red" },
];

function CakeIcon({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M32 6c-4 4-4 8 0 8s4-4 0-8z" fill="#FFB020" />
      <rect x="30" y="12" width="4" height="8" rx="2" fill="#3b2a6b" />
      <path d="M10 30c0-6 5-10 11-10h22c6 0 11 4 11 10v4H10v-4z" fill="#FF6B6B" stroke="#3b2a6b" strokeWidth="2" />
      <rect x="8" y="34" width="48" height="12" rx="3" fill="#FFD166" stroke="#3b2a6b" strokeWidth="2" />
      <rect x="6" y="46" width="52" height="12" rx="3" fill="#FF9F43" stroke="#3b2a6b" strokeWidth="2" />
    </svg>
  );
}

export default function App() {
  const [showBirthdays, setShowBirthdays] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!showBirthdays) return;
    const onKey = (e) => e.key === "Escape" && setShowBirthdays(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showBirthdays]);

  const openProps = {
    role: "button",
    tabIndex: 0,
    onClick: () => setShowBirthdays(true),
    onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && setShowBirthdays(true),
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <button className="hamburger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Menu size={24} strokeWidth={1.8} />
          </button>
          <div className="logo">Logo</div>
        </div>
        <div className="header-right">
          <button className="bell" aria-label="Notifications">
            <Bell size={24} strokeWidth={1.5} />
            <span className="bell-dot" />
          </button>
          <div className="profile">
            <div className="avatar" />
            <div className="profile-text">
              <div className="profile-name">Asha Shetty</div>
              <div className="profile-role">Employee</div>
            </div>
            <ChevronDown size={20} strokeWidth={1.5} />
          </div>
        </div>
      </header>

      <div className="body">
        {menuOpen && <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} />}
        {/* Sidebar */}
        <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
          <button className="collapse-btn" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <nav>
            {menuItems.map(({ label, icon: Icon, active }) => (
              <a key={label} href="#" title={label} onClick={() => setMenuOpen(false)} className={`menu-item ${active ? "active" : ""}`}>
                <Icon size={22} strokeWidth={1.5} />
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="main">
          <button className="create-btn">
            <Plus size={14} /> Create Category
          </button>

          <p className="welcome">Here’s what’s happening at your workplace today.</p>

          {/* Banner cards */}
          <div className="banners">
            <div className="banner purple clickable" {...openProps}>
              <div className="cake-circle">
                <CakeIcon size={62} />
              </div>
              <div>
                <div className="banner-title bold">It’s Your Birthday!</div>
                <div className="banner-sub">Wishing you a wonderful birthday</div>
              </div>
            </div>

            <div className="banner yellow clickable" {...openProps}>
              <div className="photo-avatar warm" />
              <div>
                <div className="banner-title">Happy Birthday Ashmitha!</div>
                <div className="banner-sub dark">Wishing you a wonderful birthday</div>
              </div>
              <div className="banner-deco">
                <CakeIcon size={46} />
              </div>
            </div>

            <div className="banner blue">
              <div className="photo-avatar cool" />
              <div>
                <div className="banner-title">Anup completed 3 year</div>
                <div className="banner-sub dark">Congratulations on completing 3 yrs with us!</div>
              </div>
              <div className="banner-deco party">🎉</div>
            </div>

            <div className="banner green">
              <div className="photo-avatar dark" />
              <div>
                <div className="banner-title">Chandan Deshmukh</div>
                <div className="banner-sub dark">For outstanding project delivery</div>
              </div>
              <div className="banner-deco party">🏆</div>
            </div>
          </div>

          {/* Quick links */}
          <h2 className="section-title">Quick Links</h2>
          <div className="quick-links">
            {quickLinks.map(({ label, icon: Icon }) => (
              <a key={label} href="#" className="quick-card">
                <span className="icon-tile">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <span>{label}</span>
              </a>
            ))}
          </div>

          {/* Announcements + events */}
          <div className="two-col">
            <section>
              <h2 className="section-title">Announcements</h2>
              <div className="panel">
                {announcements.map(({ title, desc, date, icon: Icon, tone }) => (
                  <div key={title} className="row">
                    <span className={`icon-tile tile-${tone}`}>
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <div className="row-text">
                      <div className="row-title">{title}</div>
                      <div className="row-sub">{desc}</div>
                    </div>
                    <div className="row-date">{date}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="section-title">Upcoming Events</h2>
              <div className="panel">
                {events.map(({ month, day, title, time }, i) => (
                  <div key={i} className="row">
                    <div className="date-tile">
                      <span>{month}</span>
                      <span>{day}</span>
                    </div>
                    <div className="row-text">
                      <div className="row-title">{title}</div>
                      <div className="row-sub">{time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Birthdays modal */}
      {showBirthdays && (
        <div className="overlay" onClick={() => setShowBirthdays(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Birthdays"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h3>Birthdays</h3>
              <button className="modal-close" aria-label="Close" onClick={() => setShowBirthdays(false)}>
                <X size={12} strokeWidth={2} />
              </button>
            </div>
            <div className="modal-list">
              {birthdays.map(({ name, tone }) => (
                <div key={name} className="bday-row">
                  <div className={`bday-avatar av-${tone}`} />
                  <div className="bday-name">Happy Birthday {name}!</div>
                  <Cake size={22} strokeWidth={1.5} className="bday-cake" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Chatbot button */}
      <button className="chatbot" aria-label="Open assistant">
        <Bot size={22} strokeWidth={1.8} />
      </button>
    </div>
  );
}