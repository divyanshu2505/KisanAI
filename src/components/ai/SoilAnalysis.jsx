// ── SoilAnalysis ──────────────────────────────────────────────────────────────
// Collapsible soil data form + latest soil analysis result display

const SOIL_FIELDS = [
  { name: "ph",           label: "pH",             placeholder: "6.5–8.0",   full: false },
  { name: "nitrogen",     label: "Nitrogen (kg/ha)",placeholder: "40–80",     full: false },
  { name: "phosphorus",   label: "Phosphorus",      placeholder: "20–50",     full: false },
  { name: "potassium",    label: "Potassium",       placeholder: "200–350",   full: false },
  { name: "moisture",     label: "Moisture %",      placeholder: "18–35",     full: false },
  { name: "organicMatter",label: "Organic Matter %",placeholder: "0.5–3.0",  full: false }
];

export function SoilAnalysis({ soilForm, latestSoilReport, loading, onChange, onAnalyze }) {
  return (
    <div className="soil-panel-body" id="soil-panel-body">
      {/* Crop selector */}
      <div className="soil-field">
        <label htmlFor="soil-crop">Fasal / Crop</label>
        <select
          id="soil-crop"
          name="crop"
          className="soil-input"
          value={soilForm.crop}
          onChange={onChange}
        >
          {["Gehu", "Sarson", "Chana", "Makka", "Dhaan", "Bajra"].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Numeric fields grid */}
      <div className="soil-grid">
        {SOIL_FIELDS.map((f) => (
          <div key={f.name} className={`soil-field ${f.full ? "soil-full" : ""}`}>
            <label htmlFor={`soil-${f.name}`}>{f.label}</label>
            <input
              id={`soil-${f.name}`}
              name={f.name}
              type="number"
              step="any"
              className="soil-input"
              placeholder={f.placeholder}
              value={soilForm[f.name] ?? ""}
              onChange={onChange}
            />
          </div>
        ))}
      </div>

      {/* Analyze button */}
      <button
        type="button"
        id="soil-analyze-btn"
        className="soil-analyze-btn"
        onClick={onAnalyze}
        disabled={loading}
      >
        {loading ? "Analyze ho raha hai..." : "🧪 Soil Analyze Karo"}
      </button>

      {/* Latest soil report */}
      {latestSoilReport && (
        <div style={{ marginTop: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: "700", color: "var(--text-secondary)", marginBottom: "6px" }}>
            Latest Result:
          </div>

          {/* Confidence bar */}
          <div style={{ marginBottom: "8px" }}>
            <div className="confidence-bar-wrap">
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Soil Score</span>
              <div className="confidence-bar">
                <div
                  className="confidence-fill"
                  style={{ width: `${latestSoilReport.soil_score ?? 0}%` }}
                />
              </div>
              <span style={{ fontSize: "12px", fontWeight: "700" }}>
                {latestSoilReport.soil_score ?? "—"}/100
              </span>
            </div>
          </div>

          {latestSoilReport.recommendations?.slice(0, 2).map((rec, i) => (
            <div
              key={i}
              style={{
                fontSize: "12px",
                padding: "8px 10px",
                background: "var(--bg-surface-2)",
                borderRadius: "8px",
                marginBottom: "4px",
                borderLeft: "3px solid var(--green-400)"
              }}
            >
              {rec}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
