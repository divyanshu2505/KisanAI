import { useState, useEffect } from "react";

// ── StatusBar ─────────────────────────────────────────────────────────────────
// Thin strip at top: weather temp, current time, online/offline status

export function StatusBar({ temperature = 28, condition = "Sunny", location = "Dadri" }) {
  const [online, setOnline] = useState(navigator.onLine);
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const handleOnline  = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    window.addEventListener("online",  handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online",  handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Time update every minute
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="status-strip" role="status" aria-live="polite">
      <span>📍 {location} · {temperature}°C {condition}</span>
      <span>
        {online ? "🟢 Online" : "🔴 Offline"} · {time}
      </span>
    </div>
  );
}

function formatTime(date) {
  return date.toLocaleTimeString("hi-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}
