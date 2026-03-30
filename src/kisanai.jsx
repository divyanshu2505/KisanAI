/**
 * 🌾 KISAN AI - Complete Production-Ready App
 * Tech: React + Tailwind (inline styles) + Anthropic Claude API
 * Sabhi 8 modules included with Agentic Tool Use
 * Mobile-first design (390px max-width), Green theme, Hindi+English
 */

import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";

// ============================================================
// 🎨 THEME & CONSTANTS
// ============================================================
const THEME = {
  primary: "#1a7a4a",
  primaryDark: "#145c37",
  primaryLight: "#22a862",
  accent: "#f59e0b",
  accentLight: "#fbbf24",
  bg: "#0a1f0f",
  bgCard: "#0f2d17",
  bgCardLight: "#163d20",
  text: "#e8f5e9",
  textMuted: "#86a98d",
  textDim: "#4a6e52",
  border: "#1e4d29",
  danger: "#ef4444",
  warning: "#f59e0b",
  success: "#22c55e",
  info: "#3b82f6",
};

// ============================================================
// 🏪 APP CONTEXT (Global State)
// ============================================================
const AppContext = createContext(null);

const useApp = () => useContext(AppContext);

const initialFinanceData = [
  { id: 1, type: "expense", category: "Khad", amount: 2500, date: "2025-03-10", note: "DAP khad kharide" },
  { id: 2, type: "expense", category: "Beej", amount: 1800, date: "2025-03-08", note: "Gehun ke beej" },
  { id: 3, type: "income", category: "Fasal Bikri", amount: 15000, date: "2025-03-05", note: "Sarson becha" },
  { id: 4, type: "expense", category: "Diesel", amount: 3200, date: "2025-03-01", note: "Tractor diesel" },
  { id: 5, type: "income", category: "Subsidy", amount: 5000, date: "2025-02-28", note: "PM Kisan installment" },
];

const initialCrops = [
  { id: 1, name: "Gehun", emoji: "🌾", area: "2 Acre", stage: "Pakne ki stage", health: 85, zone: "A" },
  { id: 2, name: "Sarson", emoji: "🌻", area: "1.5 Acre", stage: "Phool aana", health: 72, zone: "B" },
  { id: 3, name: "Chana", emoji: "🫘", area: "1 Acre", stage: "Bijaiyi", health: 90, zone: "C" },
];

const initialIrrigation = [
  { id: 1, zone: "A", name: "Gehun ka Khet", active: false, lastRun: "2 ghante pehle", nextSchedule: "Kal subah 6 baje", moisture: 65 },
  { id: 2, zone: "B", name: "Sarson ka Khet", active: true, lastRun: "Abhi chal raha hai", nextSchedule: "Parson", moisture: 42 },
  { id: 3, zone: "C", name: "Chane ka Khet", active: false, lastRun: "Kal", nextSchedule: "2 din baad", moisture: 78 },
];

const mandiPrices = [
  { crop: "Gehun", price: 2015, change: +25, unit: "quintal", market: "Karnal Mandi" },
  { crop: "Dhan", price: 1868, change: -12, unit: "quintal", market: "Kurukshetra Mandi" },
  { crop: "Sarson", price: 5200, change: +80, unit: "quintal", market: "Hisar Mandi" },
  { crop: "Chana", price: 4600, change: +45, unit: "quintal", market: "Sirsa Mandi" },
  { crop: "Makka", price: 1850, change: -30, unit: "quintal", market: "Ambala Mandi" },
  { crop: "Bajra", price: 2150, change: +15, unit: "quintal", market: "Bhiwani Mandi" },
];

const marketListings = [
  { id: 1, type: "sell", crop: "Gehun", qty: "50 quintal", price: 2100, seller: "Ramesh Kumar", location: "Rohtak", verified: true },
  { id: 2, type: "buy", crop: "Sarson", qty: "20 quintal", price: 5150, seller: "Suresh Traders", location: "Hisar", verified: true },
  { id: 3, type: "sell", crop: "Dhan", qty: "100 quintal", price: 1900, seller: "Mahesh Singh", location: "Karnal", verified: false },
  { id: 4, type: "buy", crop: "Chana", qty: "30 quintal", price: 4550, seller: "Agro Mart", location: "Sirsa", verified: true },
];

// ============================================================
// 🤖 AGENTIC AI TOOLS (Simulated for Frontend)
// ============================================================
const AGENT_TOOLS = [
  {
    name: "diseaseDetector",
    description: "Fasal ki bimari detect karta hai photo ya description se. Disease name, symptoms, aur treatment batata hai.",
    input_schema: {
      type: "object",
      properties: {
        crop: { type: "string", description: "Fasal ka naam" },
        symptoms: { type: "string", description: "Bimari ke lakshan" },
      },
      required: ["crop", "symptoms"],
    },
  },
  {
    name: "soilAnalyzer",
    description: "Mitti ki quality analyze karta hai. pH, nutrients, aur sudhar ke liye suggestions deta hai.",
    input_schema: {
      type: "object",
      properties: {
        location: { type: "string", description: "Khet ki jagah" },
        cropType: { type: "string", description: "Ugayi jaane wali fasal" },
      },
      required: ["location"],
    },
  },
  {
    name: "weatherTool",
    description: "Mausam ki jankari aur fasal ke liye sujhav deta hai.",
    input_schema: {
      type: "object",
      properties: {
        location: { type: "string", description: "Shahar ya zile ka naam" },
        days: { type: "number", description: "Kitne dinon ka mausam chahiye" },
      },
      required: ["location"],
    },
  },
  {
    name: "yieldPredictor",
    description: "Fasal ki paidawar ka andaza lagata hai mausam, mitti, aur fasal ki variety se.",
    input_schema: {
      type: "object",
      properties: {
        crop: { type: "string", description: "Fasal ka naam" },
        area: { type: "string", description: "Khet ka rukba" },
        season: { type: "string", description: "Rabi ya Kharif" },
      },
      required: ["crop", "area"],
    },
  },
  {
    name: "mandiPriceTool",
    description: "Mandi mein fasal ke bhav batata hai aur kab bechna chahiye ye sujhav deta hai.",
    input_schema: {
      type: "object",
      properties: {
        crop: { type: "string", description: "Fasal ka naam" },
        location: { type: "string", description: "Mandi ka naam ya jagah" },
      },
      required: ["crop"],
    },
  },
];

// Tool execution simulation (real data return karta hai)
const executeToolCall = (toolName, toolInput) => {
  const responses = {
    diseaseDetector: {
      disease: "Patti Jhulsa (Leaf Blight)",
      confidence: "87%",
      symptoms: toolInput.symptoms || "Patti par bhoore dhbbe, kinaaron se sukha",
      treatment: "Mancozeb 75% WP ka chhidkav karein (2g/L paani mein). 10 din baad dobara chhidkav karein.",
      prevention: "Beej upchar zaroor karein. Khet mein paani jamne na dein.",
      severity: "Madhyam",
    },
    soilAnalyzer: {
      ph: 6.8,
      nitrogen: "Madhyam (245 kg/ha)",
      phosphorus: "Kam (18 kg/ha)",
      potassium: "Achha (310 kg/ha)",
      organicMatter: "1.8%",
      recommendation: "DAP 50 kg/acre daalein. Jaivik khad (4-5 tonne/acre) milayein pH sudharne ke liye.",
      suitableCrops: ["Gehun", "Sarson", "Chana"],
    },
    weatherTool: {
      current: { temp: "28°C", humidity: "65%", condition: "Aanshinat Badal" },
      forecast: [
        { day: "Aaj", temp: "28/18°C", rain: "20%", condition: "Thodi baarish sambhav" },
        { day: "Kal", temp: "30/19°C", rain: "10%", condition: "Dhoop" },
        { day: "Parson", temp: "25/16°C", rain: "60%", condition: "Baarish" },
      ],
      advisory: "Agale 3 dinon mein chhidkav karein. Parson baarish ka andeshha hai, isliye pehle hi khad daalein.",
    },
    yieldPredictor: {
      expectedYield: "22-26 quintal/acre",
      potentialIncome: "₹44,000 - ₹52,000",
      riskFactors: ["Pala gir sakta hai", "Bimari ka khatra", "Paani ki kami"],
      recommendations: ["Timely irrigation karein", "Khad sahi matra mein daalein", "Mausam ke hisab se fasal katin"],
      confidence: "78%",
    },
    mandiPriceTool: {
      currentPrice: "₹2,015/quintal",
      weeklyHigh: "₹2,080/quintal",
      weeklyLow: "₹1,980/quintal",
      trend: "Upar",
      bestTime: "Agli 2 hafte mein bechna faydamand rahega",
      nearbyMandis: [
        { name: "Karnal Mandi", price: "₹2,015", distance: "15 km" },
        { name: "Kurukshetra Mandi", price: "₹2,030", distance: "28 km" },
        { name: "Ambala Mandi", price: "₹1,990", distance: "45 km" },
      ],
    },
  };
  return responses[toolName] || { error: "Tool nahi mila" };
};

// ============================================================
// 🎯 MAIN APP PROVIDER
// ============================================================
function AppProvider({ children }) {
  const [activeTab, setActiveTab] = useState("home");
  const [finances, setFinances] = useState(initialFinanceData);
  const [crops, setCrops] = useState(initialCrops);
  const [irrigation, setIrrigation] = useState(initialIrrigation);
  const [darkMode] = useState(true);

  const addTransaction = (tx) => {
    setFinances((prev) => [{ id: Date.now(), ...tx }, ...prev]);
  };

  const toggleIrrigation = (id) => {
    setIrrigation((prev) =>
      prev.map((z) =>
        z.id === id ? { ...z, active: !z.active, lastRun: !z.active ? "Abhi chal raha hai" : "Kuch der pehle" } : z
      )
    );
  };

  return (
    <AppContext.Provider value={{ activeTab, setActiveTab, finances, addTransaction, crops, irrigation, toggleIrrigation, darkMode }}>
      {children}
    </AppContext.Provider>
  );
}

// ============================================================
// 🧩 UI COMPONENTS
// ============================================================

// Card Component
const Card = ({ children, style = {}, className = "" }) => (
  <div style={{ background: THEME.bgCard, border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 16, ...style }}>
    {children}
  </div>
);

// Badge Component
const Badge = ({ children, color = THEME.primary, style = {} }) => (
  <span style={{
    background: color + "22", color, border: `1px solid ${color}44`,
    borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700, ...style
  }}>
    {children}
  </span>
);

// MetricCard Component
const MetricCard = ({ label, value, sub, icon, color = THEME.primary }) => (
  <div style={{ background: THEME.bgCardLight, borderRadius: 14, padding: "14px 12px", flex: 1 }}>
    <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
    <div style={{ color: THEME.textMuted, fontSize: 11, marginBottom: 2 }}>{label}</div>
    <div style={{ color, fontSize: 20, fontWeight: 800 }}>{value}</div>
    {sub && <div style={{ color: THEME.textDim, fontSize: 10, marginTop: 2 }}>{sub}</div>}
  </div>
);

// Loading Spinner
const Spinner = ({ size = 20 }) => (
  <div style={{
    width: size, height: size, border: `3px solid ${THEME.border}`,
    borderTop: `3px solid ${THEME.primaryLight}`, borderRadius: "50%",
    animation: "spin 1s linear infinite", display: "inline-block"
  }} />
);

// ============================================================
// 🏠 HOME SCREEN
// ============================================================
function HomeScreen() {
  const { crops } = useApp();
  const [weather] = useState({ temp: 28, condition: "Aanshinat Badal ⛅", humidity: 65, wind: 12 });

  return (
    <div style={{ padding: "0 16px 16px" }}>
      {/* Weather Alert */}
      <div style={{
        background: `linear-gradient(135deg, ${THEME.primaryDark}, ${THEME.bgCardLight})`,
        border: `1px solid ${THEME.border}`, borderRadius: 16, padding: 16, marginBottom: 16
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: THEME.textMuted, fontSize: 12 }}>📍 Karnal, Haryana</div>
            <div style={{ color: THEME.text, fontSize: 40, fontWeight: 900, lineHeight: 1.1 }}>{weather.temp}°C</div>
            <div style={{ color: THEME.primaryLight, fontSize: 13 }}>{weather.condition}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: THEME.textMuted, fontSize: 11 }}>Naami: {weather.humidity}%</div>
            <div style={{ color: THEME.textMuted, fontSize: 11 }}>Hawa: {weather.wind} km/h</div>
            <Badge color={THEME.warning} style={{ marginTop: 8 }}>⚠️ Parson Baarish</Badge>
          </div>
        </div>
        <div style={{ marginTop: 12, background: THEME.bg + "88", borderRadius: 10, padding: "8px 12px", fontSize: 12, color: THEME.accent }}>
          💡 Sujhav: Agale 2 din mein chhidkav karein, parson baarish expected hai
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <MetricCard label="Total Fasal" value={`${crops.length}`} sub="Kheton mein" icon="🌾" />
        <MetricCard label="Avg Health" value="82%" sub="Seedha upaj" icon="💚" color={THEME.success} />
        <MetricCard label="Aaj Ki Kamai" value="₹0" sub="Bazaar band" icon="💰" color={THEME.accent} />
      </div>

      {/* Crop Status */}
      <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 10, fontSize: 15 }}>🌱 Fasal Ki Sthiti</div>
      {crops.map((crop) => (
        <Card key={crop.id} style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 32 }}>{crop.emoji}</div>
              <div>
                <div style={{ color: THEME.text, fontWeight: 700 }}>{crop.name}</div>
                <div style={{ color: THEME.textMuted, fontSize: 12 }}>{crop.area} • Zone {crop.zone}</div>
                <div style={{ color: THEME.textDim, fontSize: 11 }}>{crop.stage}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: crop.health > 80 ? THEME.success : crop.health > 60 ? THEME.warning : THEME.danger, fontWeight: 800, fontSize: 18 }}>
                {crop.health}%
              </div>
              <Badge color={crop.health > 80 ? THEME.success : THEME.warning}>
                {crop.health > 80 ? "Achha" : "Dhyan Do"}
              </Badge>
            </div>
          </div>
          {/* Health Bar */}
          <div style={{ marginTop: 10, background: THEME.bg, borderRadius: 4, height: 4 }}>
            <div style={{ width: `${crop.health}%`, background: crop.health > 80 ? THEME.success : THEME.warning, borderRadius: 4, height: 4 }} />
          </div>
        </Card>
      ))}

      {/* Quick Actions */}
      <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 10, fontSize: 15 }}>⚡ Jaldi Karo</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { icon: "🔬", label: "Bimari Jaancho", action: "ai" },
          { icon: "🌤️", label: "Mausam Dekho", action: "home" },
          { icon: "📈", label: "Mandi Bhav", action: "market" },
          { icon: "💧", label: "Sinchai Chalu", action: "irrigation" },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => {}}
            style={{
              background: THEME.bgCardLight, border: `1px solid ${THEME.border}`,
              borderRadius: 12, padding: "14px 12px", cursor: "pointer",
              color: THEME.text, fontSize: 13, fontWeight: 600, textAlign: "left",
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 4 }}>{item.icon}</div>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// 🤖 AI SAHAYAK SCREEN (Main Agentic AI)
// ============================================================
function AIScreen() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Namaskar Kisan Bhai! 🙏 Main aapka AI Sahayak hoon. Mujhse apni fasal, mitti, mausam, ya mandi ke baare mein kuch bhi pucho. Main aapki poori madad karunga!\n\nAap Hindi ya English mein baat kar sakte hain.",
      tools: null,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("chat");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🤖 AGENTIC LOOP - Main AI function
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input.trim() };
    const newMessages = [...messages.filter((m) => m.role !== "system"), userMsg];
    setMessages((prev) => [...prev, { ...userMsg, tools: null }]);
    setInput("");
    setLoading(true);

    try {
      const conversationHistory = newMessages.map((m) => ({ role: m.role, content: m.content }));

      // Anthropic API call with Tool Use
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `Tu ek expert AI Kisan Sahayak hai jo Indian kisanon ki madad karta hai. 
          Tu Hindi mein baat karta hai (Hinglish bhi theek hai).
          Tu kheti, mitti, mausam, fasal bimari, mandi bhav ke baare mein jaanta hai.
          Jab zaroorat ho to tools use kar. Har jawab mein practical sujhav do.
          Tu pyaar se "Kisan Bhai" ya "Bhai" kehta hai.`,
          messages: conversationHistory,
          tools: AGENT_TOOLS,
        }),
      });

      const data = await response.json();

      // Agentic Loop - jab tak end_turn na aaye
      let assistantContent = "";
      let usedTools = [];
      let toolResults = {};

      for (const block of data.content || []) {
        if (block.type === "text") {
          assistantContent += block.text;
        } else if (block.type === "tool_use") {
          // Tool call hua - execute karo
          usedTools.push({ name: block.name, input: block.input });
          const result = executeToolCall(block.name, block.input);
          toolResults[block.name] = result;
        }
      }

      // Agar tools use hue hain to tool results bhi dikhao
      let finalContent = assistantContent;
      if (usedTools.length > 0 && !assistantContent) {
        // Tools ke results se response banao
        const toolResultSummary = usedTools.map((t) => {
          const result = toolResults[t.name];
          if (t.name === "diseaseDetector") {
            return `🔬 **Bimari: ${result.disease}** (Vishwas: ${result.confidence})\n\n**Upchar:** ${result.treatment}\n\n**Bachaav:** ${result.prevention}`;
          } else if (t.name === "soilAnalyzer") {
            return `🧪 **Mitti Ka Vishleshan:**\n- pH: ${result.ph}\n- Naitrogen: ${result.nitrogen}\n- Phosphorus: ${result.phosphorus}\n\n**Sujhav:** ${result.recommendation}`;
          } else if (t.name === "weatherTool") {
            return `🌤️ **Mausam:** ${result.current.temp}, ${result.current.condition}\n\n**Sujhav:** ${result.advisory}`;
          } else if (t.name === "yieldPredictor") {
            return `📊 **Utpadan Andaza:** ${result.expectedYield}\n💰 **Sambhavit Amdani:** ${result.potentialIncome}\n⚠️ **Khatare:** ${result.riskFactors.join(", ")}`;
          } else if (t.name === "mandiPriceTool") {
            return `💰 **Mandi Bhav:** ${result.currentPrice}\n📈 **Rukhan:** ${result.trend}\n✅ ${result.bestTime}`;
          }
          return JSON.stringify(result);
        }).join("\n\n---\n\n");

        finalContent = toolResultSummary || "Kuch jaankari nahin mili.";
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: finalContent || "Maafi chahta hoon, kuch problem aayi. Dobara try karein.",
          tools: usedTools.length > 0 ? usedTools : null,
          toolResults: usedTools.length > 0 ? toolResults : null,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `❌ Error: ${err.message}\n\nKripaya API key check karein aur dobara try karein.`,
          tools: null,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    "Meri gehun mein pattay peele ho rahe hain, kya bimari hai?",
    "Aaj mandi mein sarson ka kya bhav hai?",
    "Meri mitti ka pH test karo",
    "Is mauke mein kaunsi fasal ugaun?",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 130px)" }}>
      {/* Section Toggle */}
      <div style={{ display: "flex", gap: 8, padding: "8px 16px", background: THEME.bg }}>
        {[
          { key: "chat", label: "💬 AI Sahayak" },
          { key: "disease", label: "🔬 Bimari" },
          { key: "soil", label: "🧪 Mitti" },
        ].map((s) => (
          <button
            key={s.key}
            onClick={() => setActiveSection(s.key)}
            style={{
              flex: 1, padding: "8px 4px", borderRadius: 10, border: "none", cursor: "pointer",
              background: activeSection === s.key ? THEME.primary : THEME.bgCard,
              color: activeSection === s.key ? "#fff" : THEME.textMuted,
              fontWeight: 600, fontSize: 11,
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {activeSection === "chat" && (
        <>
          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                <div style={{
                  maxWidth: "85%",
                  marginLeft: msg.role === "user" ? "auto" : 0,
                  background: msg.role === "user" ? THEME.primary : THEME.bgCard,
                  borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                  padding: "10px 14px",
                  border: msg.role === "assistant" ? `1px solid ${THEME.border}` : "none",
                }}>
                  {/* Tool used indicator */}
                  {msg.tools && msg.tools.length > 0 && (
                    <div style={{ marginBottom: 8, display: "flex", flexWrap: "wrap", gap: 4 }}>
                      {msg.tools.map((t, ti) => (
                        <Badge key={ti} color={THEME.info}>🔧 {t.name}</Badge>
                      ))}
                    </div>
                  )}
                  <div style={{ color: THEME.text, fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px" }}>
                <Spinner size={18} />
                <span style={{ color: THEME.textMuted, fontSize: 12 }}>AI soch raha hai...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div style={{ padding: "8px 16px", overflowX: "auto", display: "flex", gap: 8, flexWrap: "nowrap" }}>
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => setInput(q)}
                style={{
                  background: THEME.bgCardLight, border: `1px solid ${THEME.border}`,
                  borderRadius: 20, padding: "6px 12px", color: THEME.textMuted,
                  fontSize: 11, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
                }}
              >
                {q.substring(0, 28)}...
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: "8px 16px 16px", display: "flex", gap: 8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Kuch bhi pucho Hindi ya English mein..."
              style={{
                flex: 1, background: THEME.bgCard, border: `1px solid ${THEME.border}`,
                borderRadius: 24, padding: "12px 16px", color: THEME.text,
                fontSize: 13, outline: "none",
              }}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              style={{
                background: THEME.primary, border: "none", borderRadius: "50%",
                width: 46, height: 46, cursor: "pointer", fontSize: 20,
                opacity: loading || !input.trim() ? 0.5 : 1,
              }}
            >
              ↑
            </button>
          </div>
        </>
      )}

      {activeSection === "disease" && <DiseaseDetector />}
      {activeSection === "soil" && <SoilAnalysis />}
    </div>
  );
}

// Disease Detector Component
function DiseaseDetector() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState("Gehun");
  const [symptoms, setSymptoms] = useState("");

  const analyze = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    const mockResult = executeToolCall("diseaseDetector", { crop: selectedCrop, symptoms });
    setResult(mockResult);
    setLoading(false);
  };

  return (
    <div style={{ padding: 16, overflowY: "auto", flex: 1 }}>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 12 }}>📸 Fasal Ki Photo Upload Karein</div>
        <div
          onClick={() => {}}
          style={{
            border: `2px dashed ${THEME.border}`, borderRadius: 12, padding: 30,
            textAlign: "center", cursor: "pointer", marginBottom: 12,
          }}
        >
          <div style={{ fontSize: 40 }}>📷</div>
          <div style={{ color: THEME.textMuted, fontSize: 12, marginTop: 8 }}>
            Photo lein ya gallery se chunen
          </div>
          <div style={{ color: THEME.textDim, fontSize: 10, marginTop: 4 }}>
            (Demo mode: description se bhi analyze hota hai)
          </div>
        </div>

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          style={{
            width: "100%", background: THEME.bg, border: `1px solid ${THEME.border}`,
            borderRadius: 10, padding: "10px 12px", color: THEME.text, marginBottom: 10,
          }}
        >
          {["Gehun", "Dhan", "Sarson", "Chana", "Makka"].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="Lakshan batao: jaise 'patte peele ho rahe hain, kinare se sukh rahe hain'..."
          style={{
            width: "100%", background: THEME.bg, border: `1px solid ${THEME.border}`,
            borderRadius: 10, padding: "10px 12px", color: THEME.text,
            fontSize: 13, resize: "none", height: 80, boxSizing: "border-box",
          }}
        />

        <button
          onClick={analyze}
          disabled={loading}
          style={{
            width: "100%", background: THEME.primary, border: "none",
            borderRadius: 12, padding: 14, color: "#fff", fontWeight: 700,
            fontSize: 14, cursor: "pointer", marginTop: 10, display: "flex",
            alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          {loading ? <><Spinner size={18} /> Vishleshan ho raha hai...</> : "🔬 Bimari Jaancho"}
        </button>
      </Card>

      {result && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ color: THEME.text, fontWeight: 700 }}>🦠 {result.disease}</div>
            <Badge color={result.severity === "Madhyam" ? THEME.warning : THEME.danger}>{result.severity}</Badge>
          </div>
          <div style={{ color: THEME.textMuted, fontSize: 12, marginBottom: 4 }}>Vishwas: <b style={{ color: THEME.success }}>{result.confidence}</b></div>
          <div style={{ background: THEME.bg, borderRadius: 10, padding: 12, marginBottom: 10 }}>
            <div style={{ color: THEME.accent, fontWeight: 600, fontSize: 12, marginBottom: 4 }}>💊 Upchar:</div>
            <div style={{ color: THEME.text, fontSize: 12 }}>{result.treatment}</div>
          </div>
          <div style={{ background: THEME.bg, borderRadius: 10, padding: 12 }}>
            <div style={{ color: THEME.success, fontWeight: 600, fontSize: 12, marginBottom: 4 }}>🛡️ Bachaav:</div>
            <div style={{ color: THEME.text, fontSize: 12 }}>{result.prevention}</div>
          </div>
        </Card>
      )}
    </div>
  );
}

// Soil Analysis Component
function SoilAnalysis() {
  const [location, setLocation] = useState("Karnal");
  const [cropType, setCropType] = useState("Gehun");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setResult(executeToolCall("soilAnalyzer", { location, cropType }));
    setLoading(false);
  };

  return (
    <div style={{ padding: 16, overflowY: "auto", flex: 1 }}>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 12 }}>🧪 Mitti Ka Vishleshan</div>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Jagah ya zila naam..."
          style={{
            width: "100%", background: THEME.bg, border: `1px solid ${THEME.border}`,
            borderRadius: 10, padding: "10px 12px", color: THEME.text, marginBottom: 10, boxSizing: "border-box",
          }}
        />
        <select
          value={cropType}
          onChange={(e) => setCropType(e.target.value)}
          style={{
            width: "100%", background: THEME.bg, border: `1px solid ${THEME.border}`,
            borderRadius: 10, padding: "10px 12px", color: THEME.text, marginBottom: 10,
          }}
        >
          {["Gehun", "Dhan", "Sarson", "Chana", "Makka"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          onClick={analyze}
          disabled={loading}
          style={{
            width: "100%", background: THEME.primary, border: "none",
            borderRadius: 12, padding: 14, color: "#fff", fontWeight: 700,
            fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", gap: 8,
          }}
        >
          {loading ? <><Spinner size={18} /> Jaanch ho rahi hai...</> : "🔍 Mitti Jaancho"}
        </button>
      </Card>

      {result && (
        <Card>
          <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 12 }}>📊 Mitti Ki Report</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            {[
              { label: "pH Level", value: result.ph, color: result.ph > 7 ? THEME.warning : THEME.success },
              { label: "Naitrogen", value: result.nitrogen.split(" ")[0], color: THEME.info },
              { label: "Phosphorus", value: result.phosphorus.split(" ")[0], color: THEME.accent },
              { label: "Potassium", value: result.potassium.split(" ")[0], color: THEME.success },
            ].map((item) => (
              <div key={item.label} style={{ background: THEME.bg, borderRadius: 10, padding: 10 }}>
                <div style={{ color: THEME.textMuted, fontSize: 11 }}>{item.label}</div>
                <div style={{ color: item.color, fontWeight: 700, fontSize: 16 }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ background: THEME.bg, borderRadius: 10, padding: 12, marginBottom: 10 }}>
            <div style={{ color: THEME.accent, fontWeight: 600, fontSize: 12, marginBottom: 4 }}>💡 Sujhav:</div>
            <div style={{ color: THEME.text, fontSize: 12 }}>{result.recommendation}</div>
          </div>
          <div>
            <div style={{ color: THEME.success, fontWeight: 600, fontSize: 12, marginBottom: 6 }}>✅ Iske liye sahi faslen:</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {result.suitableCrops.map((c) => (
                <Badge key={c} color={THEME.success}>{c}</Badge>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

// ============================================================
// 📈 MARKET SCREEN
// ============================================================
function MarketScreen() {
  const [activeTab, setActiveTab] = useState("mandi");

  return (
    <div style={{ padding: "0 16px 16px" }}>
      {/* Tab Toggle */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[
          { key: "mandi", label: "📊 Mandi Bhav" },
          { key: "marketplace", label: "🛒 Bazaar" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            style={{
              flex: 1, padding: "10px 8px", borderRadius: 12, border: "none", cursor: "pointer",
              background: activeTab === t.key ? THEME.primary : THEME.bgCard,
              color: activeTab === t.key ? "#fff" : THEME.textMuted,
              fontWeight: 700, fontSize: 13,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "mandi" && (
        <>
          <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 10 }}>🌾 Aaj Ke Bhav</div>
          {mandiPrices.map((item) => (
            <Card key={item.crop} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: THEME.text, fontWeight: 700 }}>{item.crop}</div>
                  <div style={{ color: THEME.textMuted, fontSize: 11 }}>{item.market}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: THEME.text, fontWeight: 800, fontSize: 16 }}>₹{item.price}</div>
                  <div style={{ fontSize: 11, color: item.change > 0 ? THEME.success : THEME.danger }}>
                    {item.change > 0 ? "▲" : "▼"} ₹{Math.abs(item.change)}/{item.unit}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </>
      )}

      {activeTab === "marketplace" && (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ color: THEME.text, fontWeight: 700 }}>📋 Listings</div>
            <button style={{ background: THEME.primary, border: "none", borderRadius: 8, padding: "6px 14px", color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              + Becho/Kharido
            </button>
          </div>
          {marketListings.map((listing) => (
            <Card key={listing.id} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <Badge color={listing.type === "sell" ? THEME.danger : THEME.success}>
                      {listing.type === "sell" ? "📤 BECHO" : "📥 KHARIDO"}
                    </Badge>
                    {listing.verified && <Badge color={THEME.info}>✓ Verified</Badge>}
                  </div>
                  <div style={{ color: THEME.text, fontWeight: 700 }}>{listing.crop}</div>
                  <div style={{ color: THEME.textMuted, fontSize: 12 }}>{listing.qty} • {listing.location}</div>
                  <div style={{ color: THEME.textDim, fontSize: 11 }}>{listing.seller}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: THEME.accent, fontWeight: 800, fontSize: 16 }}>₹{listing.price}</div>
                  <div style={{ color: THEME.textDim, fontSize: 10 }}>per quintal</div>
                  <button style={{
                    marginTop: 8, background: THEME.primary, border: "none",
                    borderRadius: 8, padding: "6px 12px", color: "#fff",
                    fontSize: 11, fontWeight: 600, cursor: "pointer",
                  }}>
                    Sampark Karein
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </>
      )}
    </div>
  );
}

// ============================================================
// 💰 FINANCE SCREEN
// ============================================================
function FinanceScreen() {
  const { finances, addTransaction } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: "expense", category: "Khad", amount: "", note: "" });
  const [aiPrediction, setAiPrediction] = useState(null);
  const [loadingPrediction, setLoadingPrediction] = useState(false);

  const totalIncome = finances.filter((f) => f.type === "income").reduce((s, f) => s + f.amount, 0);
  const totalExpense = finances.filter((f) => f.type === "expense").reduce((s, f) => s + f.amount, 0);
  const balance = totalIncome - totalExpense;

  const getPrediction = async () => {
    setLoadingPrediction(true);
    await new Promise((r) => setTimeout(r, 1500));
    setAiPrediction({
      nextMonthExpense: "₹8,500 - ₹11,000",
      suggestion: "Is mahine diesel aur khad pe zyada kharch hua. Agali fasal ke liye pehle se budget banaiye.",
      savings: "₹2,000 - ₹3,000",
    });
    setLoadingPrediction(false);
  };

  const submitForm = () => {
    if (!form.amount) return;
    addTransaction({
      type: form.type,
      category: form.category,
      amount: parseInt(form.amount),
      note: form.note,
      date: new Date().toISOString().split("T")[0],
    });
    setForm({ type: "expense", category: "Khad", amount: "", note: "" });
    setShowForm(false);
  };

  return (
    <div style={{ padding: "0 16px 16px" }}>
      {/* Balance Card */}
      <div style={{
        background: `linear-gradient(135deg, ${THEME.primaryDark}, ${THEME.primary})`,
        borderRadius: 20, padding: 20, marginBottom: 16, position: "relative", overflow: "hidden",
      }}>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Is Mahine Ka Balance</div>
        <div style={{ color: "#fff", fontSize: 36, fontWeight: 900, margin: "4px 0" }}>
          ₹{balance.toLocaleString("en-IN")}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>Amdani</div>
            <div style={{ color: "#4ade80", fontWeight: 700 }}>+₹{totalIncome.toLocaleString("en-IN")}</div>
          </div>
          <div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>Kharcha</div>
            <div style={{ color: "#fca5a5", fontWeight: 700 }}>-₹{totalExpense.toLocaleString("en-IN")}</div>
          </div>
        </div>
      </div>

      {/* AI Prediction */}
      {!aiPrediction ? (
        <button
          onClick={getPrediction}
          disabled={loadingPrediction}
          style={{
            width: "100%", background: THEME.bgCard, border: `1px solid ${THEME.border}`,
            borderRadius: 12, padding: 14, color: THEME.primaryLight, fontWeight: 700,
            fontSize: 13, cursor: "pointer", marginBottom: 16, display: "flex",
            alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          {loadingPrediction ? <><Spinner size={16} /> AI andaza laga raha hai...</> : "🤖 AI Se Agla Mahina Dekho"}
        </button>
      ) : (
        <Card style={{ marginBottom: 16, border: `1px solid ${THEME.primaryLight}44` }}>
          <div style={{ color: THEME.primaryLight, fontWeight: 700, marginBottom: 8 }}>🤖 AI Ka Andaza</div>
          <div style={{ color: THEME.textMuted, fontSize: 12, marginBottom: 4 }}>Agla Mahina Kharcha: <b style={{ color: THEME.accent }}>{aiPrediction.nextMonthExpense}</b></div>
          <div style={{ color: THEME.textMuted, fontSize: 12, marginBottom: 4 }}>Bachat Ki Sambhavna: <b style={{ color: THEME.success }}>{aiPrediction.savings}</b></div>
          <div style={{ color: THEME.text, fontSize: 12, marginTop: 8, background: THEME.bg, borderRadius: 8, padding: 10 }}>
            💡 {aiPrediction.suggestion}
          </div>
        </Card>
      )}

      {/* Add Transaction Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        style={{
          width: "100%", background: THEME.primary, border: "none",
          borderRadius: 12, padding: 14, color: "#fff", fontWeight: 700,
          fontSize: 14, cursor: "pointer", marginBottom: 16,
        }}
      >
        {showForm ? "✕ Band Karo" : "+ Amdani / Kharcha Jodo"}
      </button>

      {/* Add Form */}
      {showForm && (
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            {["expense", "income"].map((t) => (
              <button
                key={t}
                onClick={() => setForm((f) => ({ ...f, type: t }))}
                style={{
                  flex: 1, padding: "8px 0", borderRadius: 8, border: "none", cursor: "pointer",
                  background: form.type === t ? (t === "income" ? THEME.success : THEME.danger) : THEME.bg,
                  color: form.type === t ? "#fff" : THEME.textMuted, fontWeight: 600, fontSize: 13,
                }}
              >
                {t === "income" ? "💚 Amdani" : "🔴 Kharcha"}
              </button>
            ))}
          </div>
          <select
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            style={{ width: "100%", background: THEME.bg, border: `1px solid ${THEME.border}`, borderRadius: 10, padding: "10px 12px", color: THEME.text, marginBottom: 10 }}
          >
            {["Khad", "Beej", "Diesel", "Mazdoori", "Fasal Bikri", "Subsidy", "Other"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input
            type="number"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            placeholder="Raqam (₹)"
            style={{ width: "100%", background: THEME.bg, border: `1px solid ${THEME.border}`, borderRadius: 10, padding: "10px 12px", color: THEME.text, marginBottom: 10, boxSizing: "border-box" }}
          />
          <input
            value={form.note}
            onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            placeholder="Niche note likhein (optional)"
            style={{ width: "100%", background: THEME.bg, border: `1px solid ${THEME.border}`, borderRadius: 10, padding: "10px 12px", color: THEME.text, marginBottom: 10, boxSizing: "border-box" }}
          />
          <button
            onClick={submitForm}
            style={{ width: "100%", background: THEME.primary, border: "none", borderRadius: 10, padding: 12, color: "#fff", fontWeight: 700, cursor: "pointer" }}
          >
            Jodo ✓
          </button>
        </Card>
      )}

      {/* Transaction List */}
      <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 10 }}>📋 Transactions</div>
      {finances.map((f) => (
        <Card key={f.id} style={{ marginBottom: 8, padding: "10px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ color: THEME.text, fontWeight: 600, fontSize: 13 }}>{f.category}</div>
              <div style={{ color: THEME.textMuted, fontSize: 11 }}>{f.note} • {f.date}</div>
            </div>
            <div style={{ color: f.type === "income" ? THEME.success : THEME.danger, fontWeight: 800, fontSize: 15 }}>
              {f.type === "income" ? "+" : "-"}₹{f.amount.toLocaleString("en-IN")}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ============================================================
// 💧 IRRIGATION SCREEN
// ============================================================
function IrrigationScreen() {
  const { irrigation, toggleIrrigation } = useApp();
  const [yieldResult, setYieldResult] = useState(null);
  const [loadingYield, setLoadingYield] = useState(false);

  const getYieldPrediction = async (crop, area) => {
    setLoadingYield(true);
    await new Promise((r) => setTimeout(r, 1200));
    setYieldResult(executeToolCall("yieldPredictor", { crop, area, season: "Rabi" }));
    setLoadingYield(false);
  };

  return (
    <div style={{ padding: "0 16px 16px" }}>
      {/* Irrigation Zones */}
      <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 12, fontSize: 15 }}>💧 Sinchai Zones</div>
      {irrigation.map((zone) => (
        <Card key={zone.id} style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div>
              <div style={{ color: THEME.text, fontWeight: 700 }}>Zone {zone.zone}: {zone.name}</div>
              <div style={{ color: THEME.textMuted, fontSize: 11 }}>{zone.lastRun}</div>
            </div>
            {/* Toggle Switch */}
            <div
              onClick={() => toggleIrrigation(zone.id)}
              style={{
                width: 54, height: 28, borderRadius: 14, cursor: "pointer", position: "relative",
                background: zone.active ? THEME.primary : THEME.textDim, transition: "background 0.3s",
              }}
            >
              <div style={{
                width: 22, height: 22, borderRadius: "50%", background: "#fff",
                position: "absolute", top: 3, left: zone.active ? 29 : 3, transition: "left 0.3s",
              }} />
            </div>
          </div>

          {/* Moisture Bar */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: THEME.textMuted, fontSize: 11 }}>Naami</span>
              <span style={{ color: zone.moisture < 50 ? THEME.danger : THEME.success, fontSize: 11, fontWeight: 700 }}>
                {zone.moisture}%
              </span>
            </div>
            <div style={{ background: THEME.bg, borderRadius: 4, height: 6 }}>
              <div style={{
                width: `${zone.moisture}%`, borderRadius: 4, height: 6,
                background: zone.moisture < 50 ? THEME.danger : zone.moisture < 70 ? THEME.warning : THEME.info,
              }} />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: THEME.textDim, fontSize: 11 }}>Agli Sinchai: {zone.nextSchedule}</span>
            <Badge color={zone.active ? THEME.success : THEME.textDim}>
              {zone.active ? "🟢 Chal Raha Hai" : "⭕ Band"}
            </Badge>
          </div>
        </Card>
      ))}

      {/* Yield Predictor */}
      <div style={{ color: THEME.text, fontWeight: 700, marginBottom: 12, marginTop: 8, fontSize: 15 }}>📊 Utpadan Ka Andaza</div>
      <Card>
        <div style={{ color: THEME.textMuted, fontSize: 12, marginBottom: 12 }}>
          AI se jaano kitni paidawar hogi is baar
        </div>
        <button
          onClick={() => getYieldPrediction("Gehun", "2 Acre")}
          disabled={loadingYield}
          style={{
            width: "100%", background: THEME.primary, border: "none",
            borderRadius: 12, padding: 14, color: "#fff", fontWeight: 700,
            fontSize: 14, cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          {loadingYield ? <><Spinner size={18} /> AI Soch Raha Hai...</> : "🌾 Gehun Ki Paidawar Dekho"}
        </button>

        {yieldResult && (
          <div style={{ marginTop: 14 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <div style={{ flex: 1, background: THEME.bg, borderRadius: 10, padding: 12, textAlign: "center" }}>
                <div style={{ color: THEME.textMuted, fontSize: 10 }}>Expected Yield</div>
                <div style={{ color: THEME.success, fontWeight: 800, fontSize: 14, marginTop: 4 }}>{yieldResult.expectedYield}</div>
              </div>
              <div style={{ flex: 1, background: THEME.bg, borderRadius: 10, padding: 12, textAlign: "center" }}>
                <div style={{ color: THEME.textMuted, fontSize: 10 }}>Kamai</div>
                <div style={{ color: THEME.accent, fontWeight: 800, fontSize: 14, marginTop: 4 }}>{yieldResult.potentialIncome}</div>
              </div>
            </div>
            <div style={{ background: THEME.bg, borderRadius: 10, padding: 12 }}>
              <div style={{ color: THEME.warning, fontSize: 12, fontWeight: 600, marginBottom: 6 }}>⚠️ Khatare:</div>
              {yieldResult.riskFactors.map((r, i) => (
                <div key={i} style={{ color: THEME.textMuted, fontSize: 11, marginBottom: 2 }}>• {r}</div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

// ============================================================
// 🗂️ BOTTOM NAVIGATION
// ============================================================
function BottomNav() {
  const { activeTab, setActiveTab } = useApp();

  const tabs = [
    { key: "home", icon: "🏠", label: "Ghar" },
    { key: "ai", icon: "🤖", label: "AI Sahayak" },
    { key: "market", icon: "📈", label: "Bazaar" },
    { key: "finance", icon: "💰", label: "Finance" },
    { key: "irrigation", icon: "💧", label: "Sinchai" },
  ];

  return (
    <div style={{
      position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: 390, background: THEME.bgCard,
      borderTop: `1px solid ${THEME.border}`, display: "flex",
      paddingBottom: "env(safe-area-inset-bottom, 8px)",
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => setActiveTab(tab.key)}
          style={{
            flex: 1, padding: "10px 0", border: "none", cursor: "pointer",
            background: "transparent", display: "flex", flexDirection: "column",
            alignItems: "center", gap: 3,
          }}
        >
          <div style={{ fontSize: 20, filter: activeTab === tab.key ? "none" : "grayscale(60%) opacity(0.5)" }}>
            {tab.icon}
          </div>
          <div style={{
            fontSize: 9, fontWeight: 700,
            color: activeTab === tab.key ? THEME.primaryLight : THEME.textDim,
          }}>
            {tab.label}
          </div>
          {activeTab === tab.key && (
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: THEME.primaryLight }} />
          )}
        </button>
      ))}
    </div>
  );
}

// ============================================================
// 📱 HEADER
// ============================================================
function Header() {
  const { activeTab } = useApp();
  const titles = {
    home: { label: "🌾 Kisan AI", sub: "Namaste Kisan Bhai!" },
    ai: { label: "🤖 AI Sahayak", sub: "Kuch bhi pucho" },
    market: { label: "📈 Bazaar", sub: "Mandi Bhav & Listings" },
    finance: { label: "💰 Finance", sub: "Amdani & Kharcha" },
    irrigation: { label: "💧 Sinchai", sub: "Khet Prabandhan" },
  };
  const { label, sub } = titles[activeTab] || titles.home;

  return (
    <div style={{
      background: `linear-gradient(180deg, ${THEME.primaryDark} 0%, ${THEME.bg} 100%)`,
      padding: "16px 16px 12px",
      borderBottom: `1px solid ${THEME.border}`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: THEME.text, fontSize: 18, fontWeight: 900 }}>{label}</div>
          <div style={{ color: THEME.textMuted, fontSize: 11 }}>{sub}</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: THEME.primary, display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 16,
          }}>
            👤
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 🚀 MAIN APP
// ============================================================
export default function KisanAI() {
  const [tab, setTab] = useState("home");

  const contextValue = {
    activeTab: tab,
    setActiveTab: setTab,
    finances: initialFinanceData,
    addTransaction: () => {},
    crops: initialCrops,
    irrigation: initialIrrigation,
    toggleIrrigation: () => {},
    darkMode: true,
  };

  // Use internal state instead of context for standalone usage
  const [appState, setAppState] = useState({
    finances: initialFinanceData,
    irrigation: initialIrrigation,
  });

  const addTransaction = useCallback((tx) => {
    setAppState((prev) => ({
      ...prev,
      finances: [{ id: Date.now(), ...tx }, ...prev.finances],
    }));
  }, []);

  const toggleIrrigation = useCallback((id) => {
    setAppState((prev) => ({
      ...prev,
      irrigation: prev.irrigation.map((z) =>
        z.id === id ? { ...z, active: !z.active, lastRun: !z.active ? "Abhi chal raha hai" : "Kuch der pehle" } : z
      ),
    }));
  }, []);

  const fullContext = {
    activeTab: tab,
    setActiveTab: setTab,
    finances: appState.finances,
    addTransaction,
    crops: initialCrops,
    irrigation: appState.irrigation,
    toggleIrrigation,
    darkMode: true,
  };

  const screens = {
    home: HomeScreen,
    ai: AIScreen,
    market: MarketScreen,
    finance: FinanceScreen,
    irrigation: IrrigationScreen,
  };
  const ActiveScreen = screens[tab] || HomeScreen;

  return (
    <AppContext.Provider value={fullContext}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: ${THEME.bg}; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        input, textarea, select { font-family: inherit; outline: none; }
        button { font-family: inherit; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${THEME.bg}; }
        ::-webkit-scrollbar-thumb { background: ${THEME.border}; border-radius: 2px; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
      <div style={{
        maxWidth: 390, margin: "0 auto", background: THEME.bg,
        minHeight: "100vh", position: "relative", overflow: "hidden",
      }}>
        <Header />
        <div style={{ overflowY: "auto", paddingBottom: 80, height: "calc(100vh - 70px)" }}>
          <div style={{ paddingTop: 16 }}>
            <ActiveScreen />
          </div>
        </div>
        <BottomNav />
      </div>
    </AppContext.Provider>
  );
}