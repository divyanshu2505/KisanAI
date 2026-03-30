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
          <h2 className="screen-title">Sinchai 💧</h2>
          <p className="screen-subtitle">Zone control, water stats aur AI schedule</p>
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
            Kal baarish ka chance hai — Zone 1 ko short cycle (30 min) par rakho.
            Zone 2 ko aaj subah 40 min do kyunki moisture low hai (19%).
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
