import { lazy, Suspense, useState, useCallback } from "react";
import { Routes, Route } from "react-router-dom";
import { Bot } from "lucide-react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { menuItems } from "./data";
import "./App.css";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Placeholder = lazy(() => import("./pages/Placeholder"));
const EmployeeDirectory = lazy(() => import("./pages/EmployeeDirectory"));
const EmployeeProfile = lazy(() => import("./pages/EmployeeProfile"));
const Announcements = lazy(() => import("./pages/Announcements"));
const NotFound = lazy(() => import("./pages/NotFound"));

const pageFor = (label) => {
  if (label === "Employee Directory") return <EmployeeDirectory />;
  if (/announcement/i.test(label)) return <Announcements />;
  return <Placeholder title={label} />;
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div className="app">
      <Header onMenuOpen={openMenu} />

      <div className="body">
        <Sidebar open={menuOpen} onClose={closeMenu} />

        <main className="main">
          <Suspense fallback={<div className="page-loading">Loading…</div>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/directory/:id" element={<EmployeeProfile />} />
              {menuItems.slice(1).map(({ label, path }) => (
                <Route key={path} path={path} element={pageFor(label)} />
              ))}
              <Route path="/announcements" element={<Announcements />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
      </div>

      <button className="chatbot" aria-label="Open assistant">
        <Bot size={22} strokeWidth={1.8} />
      </button>
    </div>
  );
}
