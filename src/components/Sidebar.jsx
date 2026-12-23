import { memo, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { menuItems } from "../data";

function Sidebar({ open, onClose }) {
  // Listen for Esc only while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      {open && <div className="drawer-backdrop" onClick={onClose} />}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <button className="collapse-btn" aria-label="Close menu" onClick={onClose}>
          <ChevronLeft size={18} strokeWidth={2.5} />
        </button>
        <nav>
          {menuItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              title={label}
              onClick={onClose}
              className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}
            >
              <Icon size={22} strokeWidth={1.5} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default memo(Sidebar);
