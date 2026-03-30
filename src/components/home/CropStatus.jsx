// ── CropStatus ────────────────────────────────────────────────────────────────
// 2×2 grid of crop health cards with disease risk badge

const CROPS = [
  {
    emoji: "🌾",
    name: "Gehu (North plot)",
    desc: "NDVI stable. South me yellow patch dikha — AI se confirm karo.",
    badge: "warning",
    badgeText: "Medium risk"
  },
  {
    emoji: "🟡",
    name: "Sarson (West block)",
    desc: "Healthy hai. Pod formation acchi chal rahi hai.",
    badge: "success",
    badgeText: "Healthy"
  },
  {
    emoji: "🍃",
    name: "Leaf Rust Check",
    desc: "Kal raat humidity high thi. Photo bhejo confirm karne ke liye.",
    badge: "warning",
    badgeText: "Check karo"
  },
  {
    emoji: "💧",
    name: "Irrigation Health",
    desc: "Zone 2 moisture thoda low hai (19%). Auto-schedule active hai.",
    badge: "info",
    badgeText: "Monitor"
  }
];

export function CropStatus() {
  return (
    <div className="crop-status-grid" role="list" aria-label="Fasal status">
      {CROPS.map((crop) => (
        <div key={crop.name} className="crop-card" role="listitem">
          <div className="crop-emoji" aria-hidden="true">{crop.emoji}</div>
          <div className="crop-name">{crop.name}</div>
          <div className="crop-desc">{crop.desc}</div>
          <div style={{ marginTop: "8px" }}>
            <span className={`badge ${crop.badge}`}>{crop.badgeText}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
