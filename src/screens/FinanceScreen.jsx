// ── FinanceScreen ─────────────────────────────────────────────────────────────
// Income/Expense tracker with type toggle on add form + AI harvest forecast

import { useState } from "react";
import { useFinance, CATEGORIES } from "../hooks/useFinance.js";
import { ExpenseList } from "../components/finance/ExpenseList.jsx";
import { AIPrediction } from "../components/finance/AIPrediction.jsx";
import { estimateYield } from "../agents/tools/yieldPredictor.js";

const INCOME_CATEGORIES = [
  { id: "mandi_sale",    emoji: "🌾", label: "Mandi Sale" },
  { id: "contract_farm", emoji: "📜", label: "Contract Farming" },
  { id: "subsidy",       emoji: "🏛️", label: "Govt Subsidy" },
  { id: "other_income",  emoji: "💵", label: "Other Income" }
];

export function FinanceScreen() {
  const {
    expenses, totalExpense, totalIncome, netBalance,
    addExpense, deleteExpense, getCategoryEmoji
  } = useFinance();

  const [newName,   setNewName]   = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newCat,    setNewCat]    = useState("diesel");
  const [entryType, setEntryType] = useState("expense"); // "expense" | "income"

  const prediction = estimateYield({
    crop: "Gehu", acreage: 6, soil_score: 74,
    disease_risk: "medium", rainfall_forecast_mm: 16,
    irrigation_access: true, market_price: 2275, historical_yield: 18.5
  });

  function handleAdd(evt) {
    evt.preventDefault();
    if (!newName.trim() || !newAmount) return;
    addExpense({
      name: newName.trim(),
      amount: Number(newAmount),
      category: newCat,
      type: entryType
    });
    setNewName("");
    setNewAmount("");
  }

  // Switch category defaults when type changes
  function switchType(type) {
    setEntryType(type);
    setNewCat(type === "income" ? "mandi_sale" : "diesel");
  }

  const netPositive = netBalance >= 0;
  const activeCats  = entryType === "income" ? INCOME_CATEGORIES : CATEGORIES;

  return (
    <div>
      {/* Title */}
      <div className="screen-title-bar">
        <div>
          <h2 className="screen-title">Finance 💰</h2>
          <p className="screen-subtitle">Income, kharcha aur AI harvest forecast</p>
        </div>
        <span className={`badge ${netPositive ? "success" : "danger"}`}>
          {netPositive ? "✅ Profit" : "⚠️ Loss"}
        </span>
      </div>

      {/* Summary Cards */}
      <div className="finance-summary">
        <div className="finance-card">
          <div className="finance-label">Total Income</div>
          <div className="finance-amount income">
            ₹{totalIncome.toLocaleString("en-IN")}
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
            ⬆️ Season total
          </div>
        </div>
        <div className="finance-card">
          <div className="finance-label">Total Expense</div>
          <div className="finance-amount expense">
            ₹{totalExpense.toLocaleString("en-IN")}
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
            ⬇️ Season total
          </div>
        </div>
      </div>

      {/* Net Balance Card */}
      <div className="finance-net-card">
        <div style={{ fontSize: "12px", opacity: 0.8, marginBottom: "4px" }}>Net Season Cash Flow</div>
        <div style={{ fontSize: "28px", fontWeight: "800", marginBottom: "4px" }}>
          ₹{Math.abs(netBalance).toLocaleString("en-IN")}
          <span style={{ fontSize: "14px", fontWeight: "600", marginLeft: "8px", opacity: 0.88 }}>
            {netPositive ? "Profit ✅" : "Loss ⚠️"}
          </span>
        </div>
        <div style={{ fontSize: "12px", opacity: 0.72 }}>
          Income − Expense = ₹{netBalance.toLocaleString("en-IN")}
        </div>
      </div>

      {/* Add Entry Form */}
      <p className="section-title"><span className="emoji">➕</span> Naya Entry Add Karo</p>
      <div className="add-expense-card">
        {/* Type toggle */}
        <div style={{
          display: "flex", gap: "8px", marginBottom: "12px",
          background: "var(--bg-surface-2)", padding: "4px", borderRadius: "10px"
        }}>
          {["expense", "income"].map((t) => (
            <button
              key={t}
              type="button"
              id={`finance-type-${t}`}
              onClick={() => switchType(t)}
              style={{
                flex: 1, padding: "8px", border: "none", borderRadius: "8px",
                fontWeight: "700", fontSize: "13px", cursor: "pointer",
                background: entryType === t ? (t === "income" ? "var(--green-500)" : "var(--red-500)") : "transparent",
                color: entryType === t ? "white" : "var(--text-muted)",
                transition: "all 0.18s ease"
              }}
            >
              {t === "expense" ? "⬇️ Kharcha" : "⬆️ Aamdani"}
            </button>
          ))}
        </div>

        <form onSubmit={handleAdd}>
          <div className="add-expense-row">
            <select
              id="expense-category"
              className="add-expense-input"
              style={{ maxWidth: "140px" }}
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              aria-label="Category"
            >
              {activeCats.map((c) => (
                <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>
              ))}
            </select>
            <input
              id="expense-name"
              type="text"
              className="add-expense-input"
              placeholder={entryType === "income" ? "Aamdani ka naam" : "Kharche ka naam"}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              aria-label="Entry name"
            />
          </div>
          <div className="add-expense-row">
            <input
              id="expense-amount"
              type="number"
              className="add-expense-input"
              placeholder="Amount (₹)"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              min="1"
              aria-label="Amount in rupees"
            />
            <button
              type="submit"
              id="add-expense-btn"
              className="add-btn"
              style={{
                background: entryType === "income" ? "var(--green-500)" : "var(--red-500)"
              }}
            >
              + Add
            </button>
          </div>
        </form>
      </div>

      {/* Expense / Income List */}
      <p className="section-title"><span className="emoji">🧾</span> Transactions</p>
      <ExpenseList
        expenses={expenses}
        onDelete={deleteExpense}
        getCategoryEmoji={getCategoryEmoji}
      />

      <div className="divider" />

      {/* AI Harvest Prediction */}
      <p className="section-title"><span className="emoji">🤖</span> AI Harvest Forecast</p>
      <AIPrediction prediction={prediction} />
    </div>
  );
}
