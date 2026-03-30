// ── AIPrediction ──────────────────────────────────────────────────────────────
// Harvest revenue forecast card with CSS-only horizontal bar chart

const CONF_COLORS = {
  high:   { bg: "var(--green-500)", label: "High Confidence" },
  medium: { bg: "var(--amber-400)", label: "Medium Confidence" },
  low:    { bg: "var(--red-500)",   label: "Low Confidence"  }
};

function SparkBar({ label, value, max, color, suffix = "" }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
        <span style={{ color: "var(--text-secondary)" }}>{label}</span>
        <span style={{ fontWeight: "700", color: "var(--text-primary)" }}>{value}{suffix}</span>
      </div>
      <div style={{
        height: "8px", background: "var(--border)", borderRadius: "9999px", overflow: "hidden"
      }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: color,
          borderRadius: "9999px",
          transition: "width 0.8s cubic-bezier(0.19,1,0.22,1)"
        }} />
      </div>
    </div>
  );
}

export function AIPrediction({ prediction }) {
  if (!prediction) {
    return (
      <div className="prediction-card">
        <p style={{ fontSize: "13px", color: "var(--text-muted)", textAlign: "center" }}>
          Prediction data available nahi hai.
        </p>
      </div>
    );
  }

  const {
    predicted_total_yield_quintal: yieldQ = 0,
    estimated_revenue_inr: revenueInr = 0,
    confidence = "medium",
    risk_factors = [],
    suggested_interventions = []
  } = prediction;

  const conf = CONF_COLORS[confidence] ?? CONF_COLORS.medium;

  return (
    <div className="prediction-card">
      {/* Revenue headline */}
      <div style={{
        background: "linear-gradient(135deg, var(--green-500), var(--green-700))",
        borderRadius: "12px", padding: "14px 16px", color: "white", marginBottom: "14px"
      }}>
        <div style={{ fontSize: "11px", opacity: 0.8, marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          🤖 AI Harvest Revenue Forecast
        </div>
        <div style={{ fontSize: "30px", fontWeight: "800", lineHeight: 1.1 }}>
          ₹{revenueInr.toLocaleString("en-IN")}
        </div>
        <div style={{ fontSize: "12px", opacity: 0.85, marginTop: "4px" }}>
          Expected yield: {yieldQ} quintal
        </div>
      </div>

      {/* Confidence bar */}
      <div style={{ marginBottom: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
          <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "600" }}>Confidence Level</span>
          <span style={{
            fontSize: "11px", fontWeight: "700",
            padding: "2px 10px", borderRadius: "9999px",
            background: conf.bg, color: "white"
          }}>{conf.label}</span>
        </div>
      </div>

      {/* Spark bars */}
      <SparkBar label="Expected Yield" value={yieldQ} max={50} color="var(--green-500)" suffix=" q" />
      <SparkBar
        label="Revenue (₹ thou.)"
        value={Math.round(revenueInr / 1000)}
        max={300}
        color="var(--amber-400)"
        suffix="K"
      />

      {/* Risk factors */}
      {risk_factors.length > 0 && (
        <div style={{ marginTop: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "6px" }}>
            ⚠️ Risk Factors
          </div>
          {risk_factors.map((r, i) => (
            <div key={i} style={{
              fontSize: "12px", padding: "7px 10px",
              background: "rgba(239,68,68,0.07)",
              borderLeft: "3px solid var(--red-500)",
              borderRadius: "0 8px 8px 0",
              marginBottom: "4px",
              color: "var(--text-secondary)"
            }}>
              {r}
            </div>
          ))}
        </div>
      )}

      {/* Interventions */}
      {suggested_interventions.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <div style={{ fontSize: "12px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "6px" }}>
            💡 Suggestions
          </div>
          {suggested_interventions.slice(0, 3).map((s, i) => (
            <div key={i} style={{
              fontSize: "12px", padding: "7px 10px",
              background: "rgba(26,122,74,0.07)",
              borderLeft: "3px solid var(--green-400)",
              borderRadius: "0 8px 8px 0",
              marginBottom: "4px",
              color: "var(--text-secondary)"
            }}>
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
