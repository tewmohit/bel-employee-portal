import { lazy, Suspense, useState, useCallback } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Bot } from "lucide-react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { menuItems } from "./data";
import "./App.css";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Placeholder = lazy(() => import("./pages/Placeholder"));
const EmployeeDirectory = lazy(() => import("./pages/EmployeeDirectory"));
const EmployeeProfile = lazy(() => import("./pages/EmployeeProfile"));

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
                <Route
                  key={path}
                  path={path}
                  element={
                    label === "Employee Directory" ? (
                      <EmployeeDirectory />
                    ) : (
                      <Placeholder title={label} />
                    )
                  }
                />
              ))}
              <Route path="*" element={<Navigate to="/" replace />} />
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
