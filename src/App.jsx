import { useState } from "react";
import { AppProvider } from "./context/AppContext.jsx";
import { Header } from "./components/layout/Header.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { HomeScreen } from "./screens/HomeScreen.jsx";
import { AIScreen } from "./screens/AIScreen.jsx";
import { MarketScreen } from "./screens/MarketScreen.jsx";
import { FinanceScreen } from "./screens/FinanceScreen.jsx";
import { IrrigationScreen } from "./screens/IrrigationScreen.jsx";
import { LoginScreen } from "./screens/LoginScreen.jsx";

const SCREEN_MAP = {
  home:       HomeScreen,
  ai:         AIScreen,
  market:     MarketScreen,
  finance:    FinanceScreen,
  irrigation: IrrigationScreen
};

export default function App() {
  const [loggedIn, setLoggedIn]   = useState(false);
  const [farmerData, setFarmerData] = useState(null);
  const [activeTab, setActiveTab] = useState("home");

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!loggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const ActiveScreen = SCREEN_MAP[activeTab];

  return (
    <AppProvider initialFarmerData={farmerData}>
      <div className="app-shell">
        <Header activeTab={activeTab} onTabChange={handleTabChange} />

        <main className="screen-content">
          <div className="section">
            <div className="section-inner">
              <ActiveScreen onNavigate={handleTabChange} />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </AppProvider>
  );
}
