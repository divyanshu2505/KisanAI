// ── MetricCard UI Primitive ────────────────────────────────────────────────────
// Icon + label + value + trend arrow (up | down | neutral)

export function MetricCard({ icon, label, value, trend, trendType = "neutral" }) {
  return (
    <div className="metric-card">
      <div className="metric-icon" aria-hidden="true">{icon}</div>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {trend && <div className={`metric-trend ${trendType}`}>{trend}</div>}
    </div>
  );
}
