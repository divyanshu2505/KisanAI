// ── useFinance hook ────────────────────────────────────────────────────────────
// Finance CRUD: expenses + income entries, totals, category helpers

import { useState, useCallback, useMemo } from "react";

// Expense categories
export const CATEGORIES = [
  { id: "diesel",       label: "Diesel",        emoji: "⛽" },
  { id: "fertilizer",   label: "Fertilizer",    emoji: "🧪" },
  { id: "labor",        label: "Labor",         emoji: "👷" },
  { id: "irrigation",   label: "Irrigation",    emoji: "💧" },
  { id: "seeds",        label: "Seeds",         emoji: "🌱" },
  { id: "pesticide",    label: "Pesticide",     emoji: "🌿" },
  { id: "transport",    label: "Transport",     emoji: "🚛" },
  { id: "other",        label: "Other",         emoji: "📦" }
];

// Income categories
export const INCOME_CATEGORIES = [
  { id: "mandi_sale",    label: "Mandi Sale",         emoji: "🌾" },
  { id: "contract_farm", label: "Contract Farming",   emoji: "📜" },
  { id: "subsidy",       label: "Govt Subsidy",       emoji: "🏛️" },
  { id: "other_income",  label: "Other Income",       emoji: "💵" }
];

// All categories combined (for emoji lookup)
const ALL_CATS = [...CATEGORIES, ...INCOME_CATEGORIES];

// Initial demo entries (mix of expense + income)
const INITIAL_ENTRIES = [
  { id: "e1", type: "expense", category: "diesel",      name: "Diesel (pump)",      amount: 4200,  date: "2026-03-24" },
  { id: "e2", type: "expense", category: "fertilizer",  name: "DAP Fertilizer",     amount: 8500,  date: "2026-03-22" },
  { id: "e3", type: "expense", category: "labor",       name: "Harvesting labor",   amount: 6000,  date: "2026-03-20" },
  { id: "e4", type: "expense", category: "seeds",       name: "Gehu seeds",         amount: 3200,  date: "2026-03-15" },
  { id: "e5", type: "expense", category: "irrigation",  name: "Drip maintenance",   amount: 1800,  date: "2026-03-10" },
  { id: "i1", type: "income",  category: "mandi_sale",  name: "Gehu mandi sale",    amount: 52000, date: "2026-03-18" },
  { id: "i2", type: "income",  category: "subsidy",     name: "PM-KISAN installment", amount: 2000, date: "2026-03-05" }
];

let idCounter = 200;

export function useFinance() {
  const [entries, setEntries] = useState(INITIAL_ENTRIES);

  // Computed totals
  const { expenses, incomeEntries, totalExpense, totalIncome } = useMemo(() => {
    const expenses      = entries.filter((e) => e.type !== "income");
    const incomeEntries = entries.filter((e) => e.type === "income");
    const totalExpense  = expenses.reduce((s, e) => s + e.amount, 0);
    const totalIncome   = incomeEntries.reduce((s, e) => s + e.amount, 0);
    return { expenses, incomeEntries, totalExpense, totalIncome };
  }, [entries]);

  const netBalance = totalIncome - totalExpense;

  // Add any entry (expense or income)
  const addExpense = useCallback((entry) => {
    idCounter += 1;
    setEntries((prev) => [
      {
        id: `entry${idCounter}`,
        type: entry.type ?? "expense",
        date: new Date().toISOString().slice(0, 10),
        ...entry
      },
      ...prev
    ]);
  }, []);

  // Delete by id
  const deleteExpense = useCallback((id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // Emoji lookup (searches both expense + income categories)
  const getCategoryEmoji = useCallback((categoryId) => {
    return ALL_CATS.find((c) => c.id === categoryId)?.emoji ?? "📦";
  }, []);

  return {
    // expose ALL entries so ExpenseList can show income + expense together
    expenses: entries,
    totalExpense,
    totalIncome,
    netBalance,
    addExpense,
    deleteExpense,
    getCategoryEmoji
  };
}
