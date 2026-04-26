import { useState, useRef, useEffect } from "react";
import { useAI } from "../../hooks/useAI.js";
import { SoilAnalysis } from "./SoilAnalysis.jsx";
import { useAppContext } from "../../context/AppContext.jsx";

// ── Tool display map ─────────────────────────────────────────────────────────
const TOOL_LABELS = {
  check_disease:   { label: "Disease Check",    emoji: "🔬" },
  analyze_soil:    { label: "Soil Analysis",    emoji: "🧪" },
  get_weather:     { label: "Weather",          emoji: "🌦️" },
  predict_yield:   { label: "Yield Predict",    emoji: "📊" },
  get_mandi_price: { label: "Market Price",     emoji: "💰" }
};

// ── Quick prompt chips ────────────────────────────────────────────────────────
const QUICK_PROMPTS = [
  "What are these yellow spots on my wheat?",
  "Check my mustard crop for diseases",
  "What's the weather forecast for tomorrow?",
  "What are the current wheat prices in the market?",
  "Estimate my crop yield for this season"
];

// ── FileReader helper ─────────────────────────────────────────────────────────
function fileToPayload(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      const [, base64] = result.split(",");
      resolve({ fileName: file.name, mediaType: file.type || "image/jpeg", base64, preview: result });
    };
    reader.onerror = () => reject(new Error("Image read failed"));
    reader.readAsDataURL(file);
  });
}

// ── Tool output one-liner ─────────────────────────────────────────────────────
function toolSummary(run) {
  if (run.name === "check_disease")
    return `${run.output?.disease ?? "Result"} (${Math.round((run.output?.confidence ?? 0) * 100)}%)`;
  if (run.name === "analyze_soil")
    return `Soil score: ${run.output?.soil_score ?? "—"}/100`;
  if (run.name === "get_weather")
    return run.output?.summary ?? "Weather fetched";
  if (run.name === "predict_yield")
    return `${run.output?.predicted_total_yield_quintal ?? "—"} quintals`;
  if (run.name === "get_mandi_price")
    return `₹ ${run.output?.pricePerUnitInr ?? "—"}/${run.output?.unit ?? "q"}`;
  return JSON.stringify(run.output).slice(0, 50);
}

// ── Default soil form ─────────────────────────────────────────────────────────
const DEFAULT_SOIL = {
  crop: "Wheat", ph: "7.1", nitrogen: "52",
  phosphorus: "28", potassium: "265", moisture: "24", organicMatter: "1.2"
};

function normalizeSoil(form) {
  return Object.fromEntries(
    Object.entries(form).map(([k, v]) =>
      [k, k === "crop" ? v : (v === "" ? undefined : Number(v))]
    )
  );
}

// ── AISahayakChat ─────────────────────────────────────────────────────────────
// Main chat component: messages, tool strip, soil panel, compose area
export function AISahayakChat() {
  const { farmerProfile } = useAppContext();
  const {
    messages, loading, error, toolRuns,
    latestSoilReport, askQuestion, analyzeSoil, resetConversation
  } = useAI({ farmerProfile });

  const [text, setText]                 = useState("");
  const [soilForm, setSoilForm]         = useState(DEFAULT_SOIL);
  const [imagePayload, setImagePayload] = useState(null);
  const [soilOpen, setSoilOpen]         = useState(false);
  const [recording, setRecording]       = useState(false);
  const chatEndRef    = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-scroll on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Send message handler
  async function handleSend(evt) {
    evt?.preventDefault();
    const prompt = text.trim() || (imagePayload ? "Analyze this photo for diseases and suggest next steps." : "");
    if (!prompt && !imagePayload) return;
    await askQuestion(prompt, {
      crop: soilForm.crop,
      soilProfile: normalizeSoil(soilForm),
      imageBase64: imagePayload?.base64,
      mediaType: imagePayload?.mediaType,
      imagePreview: imagePayload?.preview
    });
    setText("");
    setImagePayload(null);
  }

  async function handleQuick(prompt) {
    await askQuestion(prompt, { crop: soilForm.crop, soilProfile: normalizeSoil(soilForm) });
  }

  async function handleFile(evt) {
    const file = evt.target.files?.[0];
    if (!file) { setImagePayload(null); return; }
    setImagePayload(await fileToPayload(file));
  }

  function handleKeyDown(evt) {
    if (evt.key === "Enter" && !evt.shiftKey) { evt.preventDefault(); handleSend(); }
  }

  // 🎤 Voice recording — Web Speech API
  function toggleVoice() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice input. Please use Google Chrome.");
      return;
    }
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "en-IN";
    rec.continuous = false;
    rec.interimResults = false;
    rec.onresult = (evt) => {
      const transcript = evt.results[0]?.[0]?.transcript ?? "";
      if (transcript) setText((t) => (t ? `${t} ${transcript}` : transcript));
    };
    rec.onerror = () => setRecording(false);
    rec.onend   = () => setRecording(false);
    rec.start();
    recognitionRef.current = rec;
    setRecording(true);
  }

  return (
    <div className="ai-screen-inner">
      {/* Tool Activity Strip */}
      <div className="tool-strip" aria-label="AI tool activity" aria-live="polite">
        {toolRuns.length === 0 && !loading && (
          <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
            Tool activity will appear here...
          </span>
        )}
        {loading && <span className="tool-chip running">⚙️ AI is processing...</span>}
        {toolRuns.slice(-5).map((run) => {
          const info = TOOL_LABELS[run.name] ?? { label: run.name, emoji: "🔧" };
          return (
            <span key={run.id} className="tool-chip">
              {info.emoji} {info.label}: {toolSummary(run)}
            </span>
          );
        })}
      </div>

      {/* Quick Prompt Chips */}
      <div className="quick-chips" role="list" aria-label="Quick questions">
        {QUICK_PROMPTS.map((q) => (
          <button key={q} type="button" className="quick-chip-btn"
            onClick={() => handleQuick(q)} disabled={loading} role="listitem">
            {q}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && <div className="error-banner" role="alert">⚠️ {error}</div>}

      {/* Chat Messages */}
      <div className="chat-messages" role="log" aria-label="Conversation" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-bubble assistant"
            style={{ alignSelf: "center", textAlign: "center", color: "var(--text-muted)" }}>
            <div style={{ fontSize: "32px" }}>🌾</div>
            <div style={{ marginTop: "8px", fontSize: "13px", lineHeight: "1.6" }}>
              Welcome! I am your AI Farming Assistant.<br />
              Ask me a question or use the quick buttons above.
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`chat-bubble ${msg.role}`}>
            <div className="bubble-label">
              {msg.role === "assistant" ? "🤖 AI Assistant" : "👤 You"}
            </div>
            <div style={{ whiteSpace: "pre-wrap" }}>{msg.text}</div>
            {msg.imagePreview && (
              <img className="bubble-image" src={msg.imagePreview} alt="Uploaded crop photo" />
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div className="chat-bubble assistant">
            <div className="bubble-label">🤖 AI Assistant</div>
            <div className="typing-dots"><span /><span /><span /></div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Soil Panel Collapsible */}
      <div className="soil-panel">
        <button type="button" className="soil-panel-header"
          onClick={() => setSoilOpen((o) => !o)}
          aria-expanded={soilOpen} aria-controls="soil-panel-body">
          <span>🧪 Soil Data (optional)</span>
          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
            {soilOpen ? "▲ Hide" : "▼ Show"}
          </span>
        </button>
        {soilOpen && (
          <SoilAnalysis
            soilForm={soilForm}
            latestSoilReport={latestSoilReport}
            loading={loading}
            onChange={(e) => setSoilForm((s) => ({ ...s, [e.target.name]: e.target.value }))}
            onAnalyze={() => analyzeSoil(normalizeSoil(soilForm), soilForm.crop)}
          />
        )}
      </div>

      {/* Image preview strip */}
      {imagePayload && (
        <div style={{ padding: "6px 14px", display: "flex", alignItems: "center", gap: "8px",
          background: "var(--bg-surface-2)", borderTop: "1px solid var(--border)" }}>
          <img src={imagePayload.preview} alt="Preview"
            style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "8px" }} />
          <div style={{ flex: 1, fontSize: "12px", color: "var(--text-secondary)", overflow: "hidden",
            textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{imagePayload.fileName}</div>
          <button type="button" onClick={() => setImagePayload(null)}
            style={{ border: "none", background: "none", fontSize: "18px", cursor: "pointer",
              color: "var(--text-muted)" }} aria-label="Remove image">✕</button>
        </div>
      )}

      {/* Compose Area */}
      <div className="compose-area">
        <div className="compose-tools">
          <label className={`compose-tool-chip ${imagePayload ? "active" : ""}`} style={{ cursor: "pointer" }}>
            <input type="file" accept="image/*" hidden onChange={handleFile} />
            📷 {imagePayload ? "Photo Ready ✓" : "Upload Photo"}
          </label>
          <button type="button" className="compose-tool-chip"
            onClick={resetConversation} aria-label="Reset chat">
            🔄 Reset
          </button>
        </div>
        <form className="compose-row" onSubmit={handleSend}>
          <textarea
            id="ai-chat-input"
            className="compose-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your question... (Press Enter to send)"
            rows={1}
            aria-label="Chat message input"
          />
          {/* 🎤 Voice recording button */}
          <button
            type="button"
            id="ai-voice-btn"
            className={`voice-btn ${recording ? "recording" : ""}`}
            onClick={toggleVoice}
            aria-label={recording ? "Stop recording" : "Voice input"}
            title={recording ? "Stop recording" : "Use voice input"}
          >
            {recording ? "🔴" : "🎤"}
          </button>

          <button type="submit" id="ai-send-btn" className="send-btn"
            disabled={loading} aria-label="Send message">
            {loading ? "⏳" : "➤"}
          </button>
        </form>
      </div>
    </div>
  );
}
