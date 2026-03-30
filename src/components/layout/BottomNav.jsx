// ── Bottom Navigation ──────────────────────────────────────────────────────────
// 5 tabs: Ghar, AI Sahayak, Bazaar, Finance, Sinchai
// Active tab indicator bar + animated icon scaling

const NAV_TABS = [
  { id: "home",       emoji: "🏡", label: "Ghar" },
  { id: "ai",         emoji: "🤖", label: "AI Sahayak" },
  { id: "market",     emoji: "🛒", label: "Bazaar" },
  { id: "finance",    emoji: "💰", label: "Finance" },
  { id: "irrigation", emoji: "💧", label: "Sinchai" }
];

export function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {NAV_TABS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            id={`nav-${tab.id}`}
            className={`nav-tab ${isActive ? "active" : ""}`}
            onClick={() => onTabChange(tab.id)}
            aria-current={isActive ? "page" : undefined}
            aria-label={tab.label}
          >
            {/* Active indicator bar at top */}
            <span className="nav-indicator" aria-hidden="true" />

            {/* Tab emoji icon */}
            <span className="nav-icon" aria-hidden="true">{tab.emoji}</span>

            {/* Tab label */}
            <span className="nav-label">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
