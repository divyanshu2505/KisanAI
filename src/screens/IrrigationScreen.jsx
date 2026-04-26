import { useAppContext } from "../context/AppContext.jsx";
import { IrrigationControl } from "../components/irrigation/IrrigationControl.jsx";
import { ZoneToggle } from "../components/irrigation/ZoneToggle.jsx";

// ── IrrigationScreen ──────────────────────────────────────────────────────────
export function IrrigationScreen() {
  const { irrigationZones, toggleZone } = useAppContext();
  const activeCount = irrigationZones.filter((z) => z.active).length;

  return (
    <div>
      {/* Title */}
      <div className="screen-title-bar">
        <div>
          <h2 className="screen-title">Irrigation 💧</h2>
          <p className="screen-subtitle">Zone control, water stats and AI schedule</p>
        </div>
        <span className="badge success">{activeCount} zones on</span>
      </div>

      {/* Water Usage Gauge */}
      <IrrigationControl activeZoneCount={activeCount} totalZones={irrigationZones.length} />

      {/* AI Recommendation */}
      <div className="alert-banner success" style={{ marginBottom: "14px" }}>
        <span className="alert-icon">🤖</span>
        <div>
          <div className="alert-title">AI Recommendation</div>
          <div className="alert-body">
            Rain expected tomorrow — keep Zone 1 on a short cycle (30 mins).
            Give Zone 2 40 mins this morning as moisture is low (19%).
          </div>
        </div>
      </div>

      {/* Zone Toggle Cards */}
      <p className="section-title"><span className="emoji">🎛️</span> Zone Control</p>
      <ul className="zone-list" aria-label="Irrigation zones" role="list">
        {irrigationZones.map((zone) => (
          <li key={zone.id} role="listitem">
            <ZoneToggle zone={zone} onToggle={toggleZone} />
          </li>
        ))}
      </ul>
    </div>
  );
}
