import { createContext, useContext, useState, useCallback, useEffect } from "react";

// ── AppContext: Global state provider ─────────────────────────────────────────
// Manages: dark mode (persisted), farmer profile, irrigation zones, alert count

const AppContext = createContext(null);

const DEFAULT_FARMER = {
  name: "Rakesh Yadav",
  location: "Charkhi Dadri, Haryana",
  farmSizeAcres: 6,
  primaryCrops: ["Gehu", "Sarson"],
  irrigation: "drip + canal support"
};

const INITIAL_ZONES = [
  { id: 1, name: "Zone 1 – North Gehu",  active: true,  moisture: 26, lastRun: "2 ghante pehle", schedule: "Subah 6 baje" },
  { id: 2, name: "Zone 2 – West Gehu",   active: false, moisture: 19, lastRun: "Kal sham",        schedule: "Subah 7 baje" },
  { id: 3, name: "Zone 3 – Sarson Plot", active: true,  moisture: 23, lastRun: "4 ghante pehle",  schedule: "Subah 5:30 baje" },
  { id: 4, name: "Zone 4 – East Block",  active: false, moisture: 31, lastRun: "Kal subah",       schedule: "Sham 5 baje" }
];

// ── Read persisted dark mode from localStorage ─────────────────────────────
function getInitialDarkMode() {
  try {
    const stored = localStorage.getItem("kisanai_theme");
    if (stored !== null) return stored === "dark";
    // Respect OS preference as fallback
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  } catch {
    return false;
  }
}

function applyTheme(dark) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

export function AppProvider({ children, initialFarmerData }) {
  const [darkMode, setDarkMode] = useState(() => {
    const dark = getInitialDarkMode();
    applyTheme(dark);
    return dark;
  });

  const [farmerProfile] = useState(() =>
    initialFarmerData ? { ...DEFAULT_FARMER, ...initialFarmerData } : DEFAULT_FARMER
  );
  const [irrigationZones, setIrrigationZones] = useState(INITIAL_ZONES);
  const [alertCount]         = useState(2);

  // Sync theme to DOM + localStorage whenever darkMode changes
  useEffect(() => {
    applyTheme(darkMode);
    try { localStorage.setItem("kisanai_theme", darkMode ? "dark" : "light"); } catch {}
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const toggleZone = useCallback((zoneId) => {
    setIrrigationZones((zones) =>
      zones.map((z) => (z.id === zoneId ? { ...z, active: !z.active } : z))
    );
  }, []);

  const value = {
    darkMode,
    toggleDarkMode,
    farmerProfile,
    irrigationZones,
    toggleZone,
    alertCount
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be inside AppProvider");
  return ctx;
}
