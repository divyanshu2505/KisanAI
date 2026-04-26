// ── ZoneToggle ────────────────────────────────────────────────────────────────
// Zone card with soil moisture bar + iOS-style animated toggle

export function ZoneToggle({ zone, onToggle }) {
  const moisturePct = Math.min(100, Math.max(0, zone.moisture));

  // Moisture color hint
  let moistureLabel = "Optimal";
  let trendClass    = "up";
  if (moisturePct < 20) { moistureLabel = "Low — Needs Water!"; trendClass = "down"; }
  else if (moisturePct < 25) { moistureLabel = "Slightly Low"; trendClass = "neutral"; }

  return (
    <div className="zone-item">
      {/* Zone name + status tag */}
      <div className="zone-header">
        <div className="zone-name">{zone.name}</div>
        <span className={`zone-status-tag ${zone.active ? "on" : "off"}`}>
          {zone.active ? "💧 ON" : "⏸️ OFF"}
        </span>
      </div>

      {/* Soil moisture bar */}
      <div className="zone-moisture-bar-wrap">
        <div className="zone-moisture-label">
          <span>Soil Moisture</span>
          <span className={`metric-trend ${trendClass}`}>{zone.moisture}% · {moistureLabel}</span>
        </div>
        <div
          className="zone-moisture-bar"
          role="progressbar"
          aria-valuenow={moisturePct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Soil moisture ${zone.moisture}%`}
        >
          <div className="zone-moisture-fill" style={{ width: `${moisturePct}%` }} />
        </div>
      </div>

      {/* Footer: schedule info + toggle */}
      <div className="zone-footer">
        <div className="zone-info">
          <div>⏱️ Last run: {zone.lastRun}</div>
          <div>📅 Schedule: {zone.schedule}</div>
        </div>
        <button
          type="button"
          id={`zone-toggle-${zone.id}`}
          className={`ios-toggle ${zone.active ? "on" : ""}`}
          onClick={() => onToggle(zone.id)}
          aria-pressed={zone.active}
          aria-label={`${zone.active ? "Turn off" : "Turn on"} ${zone.name}`}
        />
      </div>
    </div>
  );
}
