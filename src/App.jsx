import { lazy, Suspense, useState, useCallback } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Bot } from "lucide-react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { menuItems } from "./data";
import "./App.css";

// Code splitting: each page is downloaded only when it is opened.
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Placeholder = lazy(() => import("./pages/Placeholder"));

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // useCallback keeps the same function between renders,
  // so memoised children (Header, Sidebar) don't re-render for nothing.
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
              {menuItems.slice(1).map(({ label, path }) => (
                <Route key={path} path={path} element={<Placeholder title={label} />} />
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
