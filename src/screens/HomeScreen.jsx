// ── HomeScreen ────────────────────────────────────────────────────────────────
// Main dashboard: weather card, crop status, quick actions, priorities, farm pulse

import { WeatherAlert } from "../components/home/WeatherAlert.jsx";
import { CropStatus } from "../components/home/CropStatus.jsx";
import { QuickActions } from "../components/home/QuickActions.jsx";

const PRIORITIES = [
  {
    level: "high",
    title: "North plot inspect karo",
    desc: "Yellow spots wale patch ka close-up photo AI Sahayak me upload karo."
  },
  {
    level: "medium",
    title: "Spray reschedule karo",
    desc: "Kal baarish ka chance hai — fungicide application dry window pe shift karo."
  },
  {
    level: "low",
    title: "Finance update karo",
    desc: "Diesel aur labor cost entries aaj ki date ke saath add karo."
  }
];

const FARM_PULSE = [
  { emoji: "💧", label: "Soil Moisture",    value: "24%",       trend: "⬇️ Thoda low", trendType: "down" },
  { emoji: "🌡️", label: "Field Temp",       value: "28°C",      trend: "Normal range", trendType: "neutral" },
  { emoji: "💵", label: "Season Cash Flow", value: "₹1.82L",    trend: "⬆️ Positive",  trendType: "up" },
  { emoji: "🚿", label: "Water Used Today", value: "18,400 L",  trend: "6% kam kal se", trendType: "up" }
];

export function HomeScreen({ onNavigate }) {
  return (
    <div>
      {/* Screen Title */}
      <div className="screen-title-bar">
        <div>
          <h2 className="screen-title">Namaste 🙏</h2>
          <p className="screen-subtitle">Aaj ke fasal aur khet ka haal dekhein</p>
        </div>
        <span className="badge warning">2 alerts</span>
      </div>

      {/* Live Weather Widget */}
      <WeatherAlert />

      {/* Crop Status Cards */}
      <p className="section-title"><span className="emoji">🌱</span> Fasal Status</p>
      <CropStatus />

      {/* Quick Action Shortcuts */}
      <p className="section-title"><span className="emoji">⚡</span> Quick Access</p>
      <QuickActions onNavigate={onNavigate} />

      {/* Today's Priority List */}
      <p className="section-title"><span className="emoji">📋</span> Aaj ke Kaam</p>
      <ul className="priority-list" aria-label="Today's priorities">
        {PRIORITIES.map((item) => (
          <li key={item.title} className="priority-item">
            <span className={`priority-dot ${item.level}`} aria-label={item.level + " priority"} />
            <div>
              <div className="priority-title">{item.title}</div>
              <div className="priority-desc">{item.desc}</div>
            </div>
          </li>
        ))}
      </ul>

      {/* Farm Pulse Metrics */}
      <p className="section-title"><span className="emoji">📊</span> Farm Pulse</p>
      <div className="metric-grid">
        {FARM_PULSE.map((m) => (
          <div key={m.label} className="metric-card">
            <div className="metric-icon">{m.emoji}</div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
            <div className={`metric-trend ${m.trendType}`}>{m.trend}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
