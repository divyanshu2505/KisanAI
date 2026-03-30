import { useState } from "react";
import { AppProvider } from "./context/AppContext.jsx";
import { Header } from "./components/layout/Header.jsx";
import { BottomNav } from "./components/layout/BottomNav.jsx";
import { StatusBar } from "./components/layout/StatusBar.jsx";
import { HomeScreen } from "./screens/HomeScreen.jsx";
import { AIScreen } from "./screens/AIScreen.jsx";
import { MarketScreen } from "./screens/MarketScreen.jsx";
import { FinanceScreen } from "./screens/FinanceScreen.jsx";
import { IrrigationScreen } from "./screens/IrrigationScreen.jsx";
import { LoginScreen } from "./screens/LoginScreen.jsx";
import "./styles.css";

// ── Screen Map ────────────────────────────────────────────────────────────────
const SCREEN_MAP = {
  home:       HomeScreen,
  ai:         AIScreen,
  market:     MarketScreen,
  finance:    FinanceScreen,
  irrigation: IrrigationScreen
};

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn]   = useState(false);
  const [farmerData, setFarmerData] = useState(null);
  const [activeTab, setActiveTab] = useState("home");

  // Login handler — called by LoginScreen with farmer profile
  function handleLogin(profile) {
    setFarmerData(profile);
    setLoggedIn(true);
  }

  function handleTabChange(nextTab) {
    if (nextTab === activeTab) return;
    if (typeof document !== "undefined" && document.startViewTransition) {
      document.startViewTransition(() => setActiveTab(nextTab));
    } else {
      setActiveTab(nextTab);
    }
  }

  // ── Login / Onboarding ────────────────────────────────────────────────────
  if (!loggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // ── Main App Shell ────────────────────────────────────────────────────────
  const ActiveScreen = SCREEN_MAP[activeTab];

  return (
    <AppProvider initialFarmerData={farmerData}>
      <div className="app-shell">
        {/* Sticky Header */}
        <Header />

        {/* Status strip: weather + online indicator */}
        <StatusBar temperature={28} condition="Partly Cloudy ☁️" location="Dadri, Haryana" />

        {/* Scrollable screen content */}
        <main
          className="screen-content"
          style={{ viewTransitionName: `screen-${activeTab}` }}
          aria-label={`${activeTab} screen`}
        >
          <ActiveScreen onNavigate={handleTabChange} />
        </main>

        {/* Fixed bottom nav */}
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </div>
    </AppProvider>
  );
}
