import { memo } from "react";
import { Bell, ChevronDown, Menu } from "lucide-react";

function Header({ onMenuOpen }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="hamburger" aria-label="Open menu" onClick={onMenuOpen}>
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
  );
}

export default memo(Header);
