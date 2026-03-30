// ── QuickActions ──────────────────────────────────────────────────────────────
// 4 shortcut buttons to navigate to other screens

const ACTIONS = [
  { emoji: "🤖", label: "AI Sahayak",  sub: "Disease check karo", tab: "ai" },
  { emoji: "📈", label: "Mandi Bhav",  sub: "Live market prices",  tab: "market" },
  { emoji: "💧", label: "Sinchai",     sub: "Zone control karo",   tab: "irrigation" },
  { emoji: "💰", label: "Finance",     sub: "Expense add karo",    tab: "finance" }
];

export function QuickActions({ onNavigate }) {
  return (
    <div className="quick-actions-grid" role="list" aria-label="Quick navigation">
      {ACTIONS.map((action) => (
        <button
          key={action.tab}
          type="button"
          id={`quick-action-${action.tab}`}
          className="quick-action-btn"
          onClick={() => onNavigate?.(action.tab)}
          role="listitem"
          aria-label={`${action.label} — ${action.sub}`}
        >
          <span className="quick-action-emoji" aria-hidden="true">{action.emoji}</span>
          <div>
            <div className="quick-action-label">{action.label}</div>
            <div className="quick-action-sub">{action.sub}</div>
          </div>
        </button>
      ))}
    </div>
  );
}
