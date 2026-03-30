// ── MandiPrices ───────────────────────────────────────────────────────────────
// Live mandi price cards with trend arrows, skeleton loader + crop emoji

const CROP_META = {
  Gehu:   { emoji: "🌾", color: "#f59e0b" },
  Sarson: { emoji: "🌻", color: "#eab308" },
  Chana:  { emoji: "🫘", color: "#84cc16" },
  Makka:  { emoji: "🌽", color: "#f97316" },
  Dhaan:  { emoji: "🍚", color: "#22c55e" },
  Bajra:  { emoji: "🌿", color: "#10b981" },
};

const MOCK_RECOMMENDATIONS = {
  Gehu:   "Agle 3 din mein wheat MSP ke karib hai — hold karo ya FCI me deliver karo.",
  Sarson: "Sarson ke bhav uper ja rahe hain — bikayi thoda roko, 4 din baad check karo.",
  Chana:  "Chana bhav stable hai — jo stock hai wo abhi sell kar do.",
  Makka:  "Makka price dip mein hai — storage mein rakho, 1 haftay baad dekhte hain.",
};

function SkeletonCard() {
  return (
    <div className="mandi-price-card" style={{ marginBottom: "10px" }}>
      <div className="skeleton" style={{ height: "18px", width: "60%", marginBottom: "10px" }} />
      <div className="skeleton" style={{ height: "30px", width: "40%", marginBottom: "8px" }} />
      <div className="skeleton" style={{ height: "12px", width: "80%" }} />
    </div>
  );
}

export function MandiPrices({ prices = [], loading, error }) {
  if (loading) {
    return (
      <div style={{ marginBottom: "16px" }}>
        {[1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert-banner warning" style={{ marginBottom: "16px" }}>
        <span className="alert-icon">⚠️</span>
        <div>
          <div className="alert-title">Mandi Data Unavailable</div>
          <div className="alert-body">{error}</div>
        </div>
      </div>
    );
  }

  if (!prices.length) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
      {prices.map((p) => {
        const meta = CROP_META[p.crop] ?? { emoji: "🌾", color: "#1a7a4a" };
        const isUp = p.trend === "up";
        const isDown = p.trend === "down";
        const rec = MOCK_RECOMMENDATIONS[p.crop];

        return (
          <div key={p.crop} className="mandi-price-card" style={{ position: "relative", overflow: "hidden" }}>
            {/* colour accent bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, width: "4px", height: "100%",
              background: meta.color, borderRadius: "4px 0 0 4px"
            }} />

            <div style={{ paddingLeft: "10px" }}>
              {/* Header row */}
              <div className="mandi-price-row" style={{ marginBottom: "2px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "24px" }}>{meta.emoji}</span>
                  <div>
                    <div className="mandi-crop-name">{p.crop}</div>
                    <div className="mandi-location">📍 {p.market}, {p.state}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="mandi-price">₹{(p.pricePerUnitInr ?? 0).toLocaleString("en-IN")}</div>
                  <div className="mandi-unit">per {p.unit ?? "quintal"}</div>
                </div>
              </div>

              {/* Trend + change */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                <div className={`mandi-trend ${isUp ? "up" : isDown ? "down" : "neutral"}`}>
                  {isUp ? "▲" : isDown ? "▼" : "→"}
                  <span style={{ marginLeft: "4px" }}>
                    {isUp ? "Badh raha hai" : isDown ? "Gir raha hai" : "Stable"}
                  </span>
                </div>
                {p.change != null && (
                  <span style={{
                    fontSize: "12px", fontWeight: "700",
                    color: isUp ? "var(--green-500)" : isDown ? "var(--red-500)" : "var(--text-muted)"
                  }}>
                    {isUp ? "+" : ""}{p.change}%
                  </span>
                )}
              </div>

              {/* AI Recommendation */}
              {rec && (
                <div className="mandi-recommendation">
                  🤖 {rec}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
