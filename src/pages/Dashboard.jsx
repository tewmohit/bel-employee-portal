import { lazy, Suspense, memo, useState, useCallback } from "react";
import { Plus } from "lucide-react";
import CakeIcon from "../components/CakeIcon";
import { quickLinks, announcements, events } from "../data";

// Loaded only the first time the popup is opened.
const BirthdaysModal = lazy(() => import("../components/BirthdaysModal"));

const Banners = memo(function Banners({ onOpenBirthdays }) {
  const openProps = {
    role: "button",
    tabIndex: 0,
    onClick: onOpenBirthdays,
    onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && onOpenBirthdays(),
  };

  return (
    <div className="banners">
      <div className="banner purple clickable" {...openProps}>
        <div className="cake-circle"><CakeIcon size={62} /></div>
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
        <div className="banner-deco"><CakeIcon size={46} /></div>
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
  );
});

const QuickLinks = memo(function QuickLinks() {
  return (
    <>
      <h2 className="section-title">Quick Links</h2>
      <div className="quick-links">
        {quickLinks.map(({ label, icon: Icon }) => (
          <a key={label} href="#" className="quick-card">
            <span className="icon-tile"><Icon size={22} strokeWidth={1.6} /></span>
            <span>{label}</span>
          </a>
        ))}
      </div>
    </>
  );
});

const Announcements = memo(function Announcements() {
  return (
    <section>
      <h2 className="section-title">Announcements</h2>
      <div className="panel">
        {announcements.map(({ title, desc, date, icon: Icon, tone }) => (
          <div key={title} className="row">
            <span className={`icon-tile tile-${tone}`}><Icon size={22} strokeWidth={1.6} /></span>
            <div className="row-text">
              <div className="row-title">{title}</div>
              <div className="row-sub">{desc}</div>
            </div>
            <div className="row-date">{date}</div>
          </div>
        ))}
      </div>
    </section>
  );
});

const UpcomingEvents = memo(function UpcomingEvents() {
  return (
    <section>
      <h2 className="section-title">Upcoming Events</h2>
      <div className="panel">
        {events.map(({ month, day, title, time }) => (
          <div key={`${day}-${title}`} className="row">
            <div className="date-tile"><span>{month}</span><span>{day}</span></div>
            <div className="row-text">
              <div className="row-title">{title}</div>
              <div className="row-sub">{time}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

export default function Dashboard() {
  const [showBirthdays, setShowBirthdays] = useState(false);
  const openBirthdays = useCallback(() => setShowBirthdays(true), []);
  const closeBirthdays = useCallback(() => setShowBirthdays(false), []);

  return (
    <>
      <button className="create-btn"><Plus size={14} /> Create Category</button>
      <p className="welcome">Here’s what’s happening at your workplace today.</p>

      <Banners onOpenBirthdays={openBirthdays} />
      <QuickLinks />

      <div className="two-col">
        <Announcements />
        <UpcomingEvents />
      </div>

      {showBirthdays && (
        <Suspense fallback={null}>
          <BirthdaysModal onClose={closeBirthdays} />
        </Suspense>
      )}
    </>
  );
}
