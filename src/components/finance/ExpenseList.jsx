// ── ExpenseList ───────────────────────────────────────────────────────────────
// Transactions list — shows both expenses (red) and income entries (green)

export function ExpenseList({ expenses = [], onDelete, getCategoryEmoji }) {
  if (!expenses.length) {
    return (
      <div style={{
        textAlign: "center", padding: "24px 16px",
        color: "var(--text-muted)", fontSize: "13px",
        background: "var(--bg-surface)", borderRadius: "12px",
        border: "1px dashed var(--border)", marginBottom: "16px"
      }}>
        <div style={{ fontSize: "32px", marginBottom: "8px" }}>📭</div>
        Abhi koi entry nahi hai. Upar se add karo!
      </div>
    );
  }

  return (
    <div className="expense-list" style={{ marginBottom: "16px" }}>
      {expenses.map((item) => {
        const isIncome = item.type === "income";
        return (
          <div
            key={item.id}
            className="expense-item"
            style={{
              borderLeft: `3px solid ${isIncome ? "var(--green-500)" : "var(--red-500)"}`,
              borderRadius: "12px"
            }}
          >
            {/* Category emoji */}
            <div className="expense-icon" aria-hidden="true">
              {getCategoryEmoji(item.category)}
            </div>

            {/* Name + date */}
            <div className="expense-info">
              <div className="expense-name">{item.name}</div>
              <div className="expense-date">
                {isIncome ? "⬆️ Aamdani" : "⬇️ Kharcha"} &nbsp;·&nbsp; {item.date}
              </div>
            </div>

            {/* Amount */}
            <div
              className="expense-amount"
              style={{ color: isIncome ? "var(--green-600)" : "var(--red-500)" }}
            >
              {isIncome ? "+" : "-"}₹{item.amount.toLocaleString("en-IN")}
            </div>

            {/* Delete button */}
            <button
              type="button"
              id={`delete-expense-${item.id}`}
              className="expense-delete"
              onClick={() => onDelete(item.id)}
              aria-label={`${item.name} hatao`}
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}
