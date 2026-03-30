import { useAppContext } from "../../context/AppContext.jsx";

// ── Header Component ───────────────────────────────────────────────────────────
// Sticky header: app logo, farmer naam, dark mode toggle aur notification bell

export function Header() {
  const { darkMode, toggleDarkMode, farmerProfile, alertCount = 0 } = useAppContext();

  return (
    <header className="app-header">
      {/* Brand */}
      <div className="header-brand">
        <div className="header-logo" aria-hidden="true">🌾</div>
        <div>
          <div className="header-title">Kisan AI</div>
          <div className="header-subtitle">{farmerProfile.name} · {farmerProfile.farmSizeAcres} acres</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="header-actions">
        {/* Dark Mode Toggle */}
        <button
          type="button"
          className="icon-btn"
          onClick={toggleDarkMode}
          aria-label={darkMode ? "Light mode on karo" : "Dark mode on karo"}
          title={darkMode ? "Light mode" : "Dark mode"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Notification Bell */}
        <button
          type="button"
          className="icon-btn"
          aria-label={`${alertCount} notifications`}
          title="Alerts"
        >
          🔔
          {alertCount > 0 && (
            <span className="notif-dot" aria-label={`${alertCount} new alerts`} />
          )}
        </button>
      </div>
    </header>
  );
}
