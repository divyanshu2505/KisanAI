import { useAppContext } from "../../context/AppContext.jsx";

const NAV_ITEMS = [
  { id: "home",       label: "Dashboard" },
  { id: "ai",         label: "AI Assistant" },
  { id: "market",     label: "Market" },
  { id: "finance",    label: "Finance" },
  { id: "irrigation", label: "Irrigation" }
];

export function Header({ activeTab, onTabChange }) {
  const { darkMode, toggleDarkMode, alertCount = 0 } = useAppContext();

  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="header-logo" aria-hidden="true">🌾</div>
        <div>
          <div className="header-title">Kisan AI</div>
          <div className="header-subtitle">Smart Farming Platform</div>
        </div>
      </div>

      <nav className="header-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`header-nav-btn ${activeTab === item.id ? "active" : ""}`}
            onClick={() => onTabChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={toggleDarkMode}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Light mode" : "Dark mode"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
        <button type="button" className="icon-btn" aria-label="Notifications" title="Alerts">
          🔔
          {alertCount > 0 && <span className="notif-dot" />}
        </button>
      </div>
    </header>
  );
}
