// ── LoginScreen ───────────────────────────────────────────────────────────────
// Onboarding / login screen — farmer profile setup + AI suggestions on entry

import { useState } from "react";

const CROPS = ["Wheat", "Mustard", "Chickpea", "Corn", "Paddy", "Pearl Millet", "Sugarcane"];
const STATES = ["Haryana", "Punjab", "Uttar Pradesh", "Rajasthan", "Madhya Pradesh", "Bihar", "Gujarat"];

// AI suggestions based on crop selection
const AI_SUGGESTIONS = {
  Wheat:   ["🌾 Time to check for yellow rust — upload a photo to AI", "💧 Plan your November–December irrigation schedule", "📊 Track market prices — MSP is ₹2275 or higher"],
  Mustard: ["🌻 Check for aphid attacks — keep your spray ready", "💰 Market prices are up — look for the right time to sell", "🌡️ Monitor temperature during pod formation"],
  Chickpea:  ["🫘 High risk of wilt disease — check soil pH", "💧 Requires less water — drip irrigation is optimal", "📅 Harvest ready in 60 days — plan your finances"],
  Corn:  ["🌽 Fall Armyworm risk detected — deploy pheromone traps", "🧪 Ideal time for Nitrogen topdressing", "🚛 Connect with poultry feed buyers for better rates"],
  Paddy:  ["🍚 Check for BLB disease — describe symptoms to AI", "💧 Paddy needs more water — configure irrigation zones", "📈 Plan your FCI delivery at MSP"],
  "Pearl Millet":  ["🌿 Drought tolerant — optimize your irrigation schedule", "🐛 Inspect for shoot fly attacks", "💰 Check animal feed market rates"],
  default: ["📸 Send crop photos to AI for disease diagnosis", "💧 Monitor soil moisture continuously", "📊 Track daily market prices"]
};

function getAISuggestions(crop) {
  return AI_SUGGESTIONS[crop] || AI_SUGGESTIONS.default;
}

export function LoginScreen({ onLogin }) {
  const [step, setStep] = useState(1); // 1 = details, 2 = AI suggestions
  const [form, setForm] = useState({
    name: "", farmName: "", state: "Haryana",
    district: "", acres: "", crop: "Wheat"
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleNext(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setLoading(true);
    // Simulate AI processing
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1400);
  }

  function handleEnter() {
    onLogin({
      name: form.name.trim() || "Farmer",
      location: `${form.district ? form.district + ", " : ""}${form.state}`,
      farmSizeAcres: Number(form.acres) || 6,
      primaryCrops: [form.crop],
      irrigation: "drip + canal support"
    });
  }

  const suggestions = getAISuggestions(form.crop);

  return (
    <div className="login-screen">
      <div className="login-visual">
        <div className="login-visual-content">
          <h2>Kisan AI Platform</h2>
          <p>India's leading intelligent farming assistant. Plan, monitor, and optimize your farm yields with the power of artificial intelligence.</p>
        </div>
      </div>

      <div className="login-form-side">
        <div className="login-card">
          {/* Logo */}
          <div className="login-logo">
            <div className="login-logo-icon">🌾</div>
            <div>
              <div className="login-app-name">Kisan AI</div>
              <div className="login-app-tagline">Smart Farming Assistant</div>
            </div>
          </div>

          {step === 1 && (
            <>
              <h1 className="login-title">Welcome!</h1>
              <p className="login-subtitle">
                Enter your details to receive personalized AI recommendations for your farm.
              </p>

              <form onSubmit={handleNext} className="login-form">
                <div className="login-field">
                  <label htmlFor="login-name">👤 Full Name</label>
                  <input
                    id="login-name"
                    name="name"
                    type="text"
                    className="login-input"
                    placeholder="E.g., Rakesh Yadav"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoFocus
                  />
                </div>

                <div className="login-field">
                  <label htmlFor="login-crop">🌾 Primary Crop</label>
                  <select
                    id="login-crop"
                    name="crop"
                    className="login-input"
                    value={form.crop}
                    onChange={handleChange}
                  >
                    {CROPS.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="login-row">
                  <div className="login-field">
                    <label htmlFor="login-state">📍 State</label>
                    <select
                      id="login-state"
                      name="state"
                      className="login-input"
                      value={form.state}
                      onChange={handleChange}
                    >
                      {STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="login-field">
                    <label htmlFor="login-acres">🏡 Acres</label>
                    <input
                      id="login-acres"
                      name="acres"
                      type="number"
                      className="login-input"
                      placeholder="E.g. 6"
                      value={form.acres}
                      onChange={handleChange}
                      min="0.5"
                      step="0.5"
                    />
                  </div>
                </div>

                <div className="login-field">
                  <label htmlFor="login-district">🗺️ District (optional)</label>
                  <input
                    id="login-district"
                    name="district"
                    type="text"
                    className="login-input"
                    placeholder="E.g., Charkhi Dadri"
                    value={form.district}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  id="login-next-btn"
                  className="login-btn"
                  disabled={loading || !form.name.trim()}
                >
                  {loading ? (
                    <span className="login-btn-loading">
                      <span className="login-spinner" />
                      Analyzing data...
                    </span>
                  ) : (
                    "Continue →"
                  )}
                </button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <div className="login-ai-header">
                <div style={{ fontSize: "36px" }}>🤖</div>
                <div>
                  <h2 className="login-title" style={{ fontSize: "20px", marginBottom: "2px" }}>
                    Hello, {form.name}!
                  </h2>
                  <p className="login-subtitle" style={{ marginBottom: 0 }}>
                    AI has generated recommendations for your {form.crop} farm:
                  </p>
                </div>
              </div>

              <div className="login-suggestions">
                {suggestions.map((s, i) => (
                  <div
                    key={i}
                    className="login-suggestion-card"
                    style={{ animationDelay: `${i * 0.12}s` }}
                  >
                    <div className="login-suggestion-num">{i + 1}</div>
                    <div className="login-suggestion-text">{s}</div>
                  </div>
                ))}
              </div>

              {/* Farm summary */}
              <div className="login-summary">
                <div className="login-summary-item">
                  <span>👤</span><span>{form.name}</span>
                </div>
                <div className="login-summary-item">
                  <span>🌾</span><span>{form.crop} • {form.acres || "6"} acres</span>
                </div>
                <div className="login-summary-item">
                  <span>📍</span><span>{form.district ? `${form.district}, ` : ""}{form.state}</span>
                </div>
              </div>

              <button
                type="button"
                id="login-enter-btn"
                className="login-btn"
                onClick={handleEnter}
              >
                🚀 Go to Dashboard
              </button>

              <button
                type="button"
                className="login-back-btn"
                onClick={() => setStep(1)}
              >
                ← Go Back
              </button>
            </>
          )}
        </div>
      </div>

      {/* Demo shortcut */}
      <button
        type="button"
        id="login-demo-btn"
        className="login-demo-link"
        onClick={() => onLogin({
          name: "Rakesh Yadav",
          location: "Charkhi Dadri, Haryana",
          farmSizeAcres: 6,
          primaryCrops: ["Wheat", "Mustard"],
          irrigation: "drip + canal support"
        })}
      >
        Open in Demo Mode →
      </button>
    </div>
  );
}
