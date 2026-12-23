import { useEffect } from "react";
import { Cake, X } from "lucide-react";
import { birthdays } from "../data";

// This component is loaded lazily and only mounted while the popup is open,
// so its Esc listener exists only when needed.
export default function BirthdaysModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Birthdays"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h3>Birthdays</h3>
          <button className="modal-close" aria-label="Close" onClick={onClose}>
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
  );
}
