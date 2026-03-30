// ── AIScreen ──────────────────────────────────────────────────────────────────
// Full-height AI Sahayak screen with disease confidence banner + pinned compose

import { useState } from "react";
import { AISahayakChat } from "../components/ai/AISahayak.jsx";

// Disease confidence banner — shown when a photo is uploaded
// (the confidence value would come from a real tool run; this shows the UI pattern)
function DiseaseConfidenceBanner({ disease, confidence, onDismiss }) {
  if (!disease) return null;
  const pct = Math.round(confidence * 100);
  const level = pct >= 80 ? "danger" : pct >= 55 ? "warning" : "info";
  const levelLabel = pct >= 80 ? "HIGH" : pct >= 55 ? "MEDIUM" : "LOW";

  return (
    <div
      className={`alert-banner ${level}`}
      style={{ margin: "0 14px 8px", position: "relative" }}
      role="alert"
      aria-live="polite"
    >
      <span className="alert-icon">🔬</span>
      <div style={{ flex: 1 }}>
        <div className="alert-title">{disease} Detected</div>
        {/* Confidence bar */}
        <div style={{ marginTop: "6px" }}>
          <div style={{
            display: "flex", justifyContent: "space-between",
            fontSize: "11px", color: "var(--text-secondary)", marginBottom: "4px"
          }}>
            <span>Confidence</span>
            <span style={{ fontWeight: "700" }}>{pct}% — {levelLabel}</span>
          </div>
          <div className="confidence-bar">
            <div
              className="confidence-fill"
              style={{
                width: `${pct}%`,
                background: pct >= 80
                  ? "linear-gradient(90deg,#ef4444,#dc2626)"
                  : pct >= 55
                  ? "linear-gradient(90deg,#f59e0b,#d97706)"
                  : "linear-gradient(90deg,var(--green-400),var(--green-500))"
              }}
            />
          </div>
        </div>
      </div>

      {/* Dismiss */}
      <button
        type="button"
        onClick={onDismiss}
        style={{
          position: "absolute", top: "10px", right: "10px",
          border: "none", background: "none", fontSize: "16px",
          cursor: "pointer", color: "var(--text-muted)", lineHeight: 1
        }}
        aria-label="Banner band karo"
      >
        ✕
      </button>
    </div>
  );
}

// ── AIScreen root ─────────────────────────────────────────────────────────────
export function AIScreen() {
  // In a real integration, this would come from the last tool run result
  // Here we just wire up the state; the ChatComponent can lift it up later
  const [demoDisease, setDemoDisease] = useState(null);

  return (
    <div className="ai-screen">
      {/* Screen header */}
      <div style={{ padding: "0 0 6px 0", flexShrink: 0 }}>
        <div className="screen-title-bar" style={{ padding: "0 0 0 0" }}>
          <div>
            <h2 className="screen-title">AI Sahayak 🤖</h2>
            <p className="screen-subtitle">
              Disease check, mandi bhav, soil analysis — sab ek jagah
            </p>
          </div>
          <span className="badge green-solid" style={{ flexShrink: 0 }}>Live</span>
        </div>
      </div>

      {/* Disease confidence banner (example: uncomment to preview) */}
      {/* <DiseaseConfidenceBanner
        disease="Late Blight"
        confidence={0.87}
        onDismiss={() => setDemoDisease(null)}
      /> */}

      {/* Full-height chat — flex-grows to fill remaining space */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <AISahayakChat />
      </div>
    </div>
  );
}
