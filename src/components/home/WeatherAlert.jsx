// ── WeatherAlert ─────────────────────────────────────────────────────────────
// Green weather card: current temp + 5-day forecast pills + rain alert banner

const FORECAST = [
  { day: "Today",  icon: "⛅", temp: "28°" },
  { day: "Tmrw",   icon: "🌧️", temp: "24°" },
  { day: "Wed",    icon: "🌧️", temp: "22°" },
  { day: "Thu",    icon: "⛅", temp: "26°" },
  { day: "Fri",    icon: "☀️", temp: "30°" }
];

export function WeatherAlert() {
  return (
    <>
      {/* Main weather card */}
      <div className="weather-card" aria-label="Current Weather">
        <div className="weather-main">
          <div>
            <div className="weather-temp">28°C</div>
            <div className="weather-desc">Partly Cloudy · Humidity 72%</div>
            <div className="weather-location">
              📍 Charkhi Dadri, Haryana
            </div>
          </div>
          <div className="weather-emoji" aria-hidden="true">⛅</div>
        </div>

        {/* 5-day forecast pills */}
        <div className="weather-forecast" role="list" aria-label="5 day forecast">
          {FORECAST.map((f) => (
            <div key={f.day} className="forecast-pill" role="listitem">
              <span className="day">{f.day}</span>
              <span className="icon" aria-hidden="true">{f.icon}</span>
              <span className="temp">{f.temp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Rain alert banner */}
      <div className="alert-banner warning" role="alert">
        <span className="alert-icon">🌧️</span>
        <div>
          <div className="alert-title">Rain alert for tomorrow!</div>
          <div className="alert-body">
            Medium rain expected tomorrow and the day after. Apply sprays
            by this evening or wait for a dry window.
          </div>
        </div>
      </div>
    </>
  );
}
