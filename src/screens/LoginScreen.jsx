// ── LoginScreen ───────────────────────────────────────────────────────────────
// Onboarding / login screen — farmer profile setup + AI suggestions on entry

import { useState } from "react";

const CROPS = ["Gehu", "Sarson", "Chana", "Makka", "Dhaan", "Bajra", "Atta"];
const STATES = ["Haryana", "Punjab", "Uttar Pradesh", "Rajasthan", "Madhya Pradesh", "Bihar", "Gujarat"];

// AI suggestions based on crop selection
const AI_SUGGESTIONS = {
  Gehu:   ["🌾 Gehu ke yellow rust ka samay hai — AI se photo bhejo", "💧 November–December mein irrigation schedule banao", "📊 Mandi bhav track karo — MSP 2275 ya upar"],
  Sarson: ["🌻 Sarson mein aphid check karo — spray ready rakho", "💰 Mandi bhav upar hain — bikayi ka sahi samay dekhna", "🌡️ Pod formation ke time temperature monitor karo"],
  Chana:  ["🫘 Chana mein wilt disease ka risk hai — soil pH check karo", "💧 Kam pani chahiye — drip irrigation best option hai", "📅 60 din mein harvest ready — finance plan banao"],
  Makka:  ["🌽 Makka mein FAW ka risk hai — trap lagao", "🧪 Nitrogen topdressing ka sahi samay hai", "🚛 Poultry feed buyers se connect karo — rate achha hai"],
  Dhaan:  ["🍚 BLB disease check karo — symptoms batao AI ko", "💧 Paddy ko zyada pani — irrigation zones set karo", "📈 MSP pe FCI mein deliver karne ka plan banao"],
  Bajra:  ["🌿 Bajra sukha tolerant hai — kam irrigation se chalega", "🐛 Shoot fly attack ka check karo", "💰 Animal feed market mein bhav check karo"],
  default: ["📸 Fasal ki photo AI ko bhejo — disease check karo", "💧 Soil moisture monitor karo", "📊 Mandi bhav track karo"]
};

function getAISuggestions(crop) {
  return AI_SUGGESTIONS[crop] || AI_SUGGESTIONS.default;
}

export function LoginScreen({ onLogin }) {
  const [step, setStep] = useState(1); // 1 = details, 2 = AI suggestions
  const [form, setForm] = useState({
    name: "", farmName: "", state: "Haryana",
    district: "", acres: "", crop: "Gehu"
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
      name: form.name.trim() || "Kisan",
      location: `${form.district ? form.district + ", " : ""}${form.state}`,
      farmSizeAcres: Number(form.acres) || 6,
      primaryCrops: [form.crop],
      irrigation: "drip + canal support"
    });
  }

  const suggestions = getAISuggestions(form.crop);

  return (
    <div className="login-screen">
      {/* Background blobs */}
      <div className="login-blob login-blob-1" />
      <div className="login-blob login-blob-2" />

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon">🌾</div>
          <div>
            <div className="login-app-name">Kisan AI</div>
            <div className="login-app-tagline">Smart Farming Sahayak</div>
          </div>
        </div>

        {step === 1 && (
          <>
            <h1 className="login-title">Namaste! 🙏</h1>
            <p className="login-subtitle">
              Apni jaankari bharein — AI aapke khet ke liye sahi sujhav dega
            </p>

            <form onSubmit={handleNext} className="login-form">
              <div className="login-field">
                <label htmlFor="login-name">👤 Aapka Naam</label>
                <input
                  id="login-name"
                  name="name"
                  type="text"
                  className="login-input"
                  placeholder="Jaise: Rakesh Yadav"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoFocus
                />
              </div>

              <div className="login-field">
                <label htmlFor="login-crop">🌾 Mukhya Fasal</label>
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
                    placeholder="e.g. 6"
                    value={form.acres}
                    onChange={handleChange}
                    min="0.5"
                    step="0.5"
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="login-district">🗺️ Zila (optional)</label>
                <input
                  id="login-district"
                  name="district"
                  type="text"
                  className="login-input"
                  placeholder="Jaise: Charkhi Dadri"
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
                    AI taiyaar kar raha hai...
                  </span>
                ) : (
                  "Aage Barho →"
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
                  Namaste, {form.name}!
                </h2>
                <p className="login-subtitle" style={{ marginBottom: 0 }}>
                  AI ne aapke {form.crop} khet ke liye yeh sujhav diye hain:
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
              🚀 App Mein Jaao
            </button>

            <button
              type="button"
              className="login-back-btn"
              onClick={() => setStep(1)}
            >
              ← Wapas Jaao
            </button>
          </>
        )}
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
          primaryCrops: ["Gehu", "Sarson"],
          irrigation: "drip + canal support"
        })}
      >
        Demo mode mein khuljao →
      </button>
    </div>
  );
}
