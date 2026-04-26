// ── CropStatus ────────────────────────────────────────────────────────────────
// 2×2 grid of crop health cards with disease risk badge

const CROPS = [
  {
    emoji: "🌾",
    name: "Wheat (North plot)",
    desc: "NDVI stable. Yellow patch detected in South — confirm with AI.",
    badge: "warning",
    badgeText: "Medium risk"
  },
  {
    emoji: "🟡",
    name: "Mustard (West block)",
    desc: "Healthy. Pod formation is progressing well.",
    badge: "success",
    badgeText: "Healthy"
  },
  {
    emoji: "🍃",
    name: "Leaf Rust Check",
    desc: "High humidity last night. Send a photo to confirm.",
    badge: "warning",
    badgeText: "Check required"
  },
  {
    emoji: "💧",
    name: "Irrigation Health",
    desc: "Zone 2 moisture is slightly low (19%). Auto-schedule is active.",
    badge: "info",
    badgeText: "Monitor"
  }
];

export function CropStatus() {
  return (
    <div className="crop-status-grid" role="list" aria-label="Crop status">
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
