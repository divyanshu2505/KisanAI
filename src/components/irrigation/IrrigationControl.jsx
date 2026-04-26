// ── IrrigationControl ─────────────────────────────────────────────────────────
// Main water usage gauge + stats panel

export function IrrigationControl({ activeZoneCount, totalZones }) {
  const usageToday   = 18400;              // L
  const dailyBudget  = 25000;             // L  
  const usagePct     = Math.round((usageToday / dailyBudget) * 100);
  const waterSaved   = dailyBudget - usageToday;
  const zonesOnPct   = totalZones > 0 ? Math.round((activeZoneCount / totalZones) * 100) : 0;

  return (
    <div>
      {/* Water usage gauge card */}
      <div className="water-gauge-card" style={{ marginBottom: "14px" }}>
        <div className="water-gauge-title">💧 Today's Water Usage</div>
        <div className="water-gauge-value">{usageToday.toLocaleString("en-IN")} L</div>
        <div className="water-gauge-sub">Daily budget: {dailyBudget.toLocaleString("en-IN")} L</div>

        <div className="water-bar-wrap">
          <div className="water-bar-label">
            <span>0 L</span>
            <span style={{ color: usagePct > 80 ? "#fca5a5" : "inherit" }}>{usagePct}% used</span>
            <span>{dailyBudget.toLocaleString("en-IN")} L</span>
          </div>
          <div className="water-bar"
            role="progressbar"
            aria-valuenow={usagePct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Water usage ${usagePct}% of daily budget`}
          >
            <div className="water-fill" style={{ width: `${usagePct}%` }} />
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        gap: "8px", marginBottom: "14px"
      }}>
        {[
          { emoji: "🟢", label: "Zones Active",  value: `${activeZoneCount}/${totalZones}` },
          { emoji: "💧", label: "Water Saved",    value: `${(waterSaved / 1000).toFixed(1)}kL` },
          { emoji: "📅", label: "Next Schedule",  value: "5:30 AM" }
        ].map((s) => (
          <div key={s.label} style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "10px 8px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "20px", marginBottom: "4px" }}>{s.emoji}</div>
            <div style={{ fontSize: "15px", fontWeight: "800", color: "var(--text-primary)" }}>{s.value}</div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: "600" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Zones-on progress */}
      <div style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "12px 14px",
        marginBottom: "14px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
          <span style={{ fontWeight: "700" }}>Zone Activation</span>
          <span style={{ color: "var(--text-muted)" }}>{activeZoneCount} of {totalZones} zones on</span>
        </div>
        <div style={{ height: "6px", background: "var(--border)", borderRadius: "9999px", overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: `${zonesOnPct}%`,
            background: "linear-gradient(90deg, var(--green-400), var(--green-600))",
            borderRadius: "9999px",
            transition: "width 0.6s cubic-bezier(0.19,1,0.22,1)"
          }} />
        </div>
      </div>
    </div>
  );
}
