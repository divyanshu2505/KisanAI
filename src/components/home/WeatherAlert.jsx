// ── WeatherAlert ─────────────────────────────────────────────────────────────
// Green weather card: current temp + 5-day forecast pills + rain alert banner

const FORECAST = [
  { day: "Aaj",  icon: "⛅", temp: "28°" },
  { day: "Kal",  icon: "🌧️", temp: "24°" },
  { day: "Parso",icon: "🌧️", temp: "22°" },
  { day: "Shu",  icon: "⛅", temp: "26°" },
  { day: "Som",  icon: "☀️", temp: "30°" }
];

export function WeatherAlert() {
  return (
    <>
      {/* Main weather card */}
      <div className="weather-card" aria-label="Aaj ka mausam">
        <div className="weather-main">
          <div>
            <div className="weather-temp">28°C</div>
            <div className="weather-desc">Aansik Badal · Humidity 72%</div>
            <div className="weather-location">
              📍 Charkhi Dadri, Haryana
            </div>
          </div>
          <div className="weather-emoji" aria-hidden="true">⛅</div>
        </div>

        {/* 5-day forecast pills */}
        <div className="weather-forecast" role="list" aria-label="5 din ka forecast">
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
          <div className="alert-title">Kal baarish ka alert!</div>
          <div className="alert-body">
            Kal aur parso medium rain expected hai. Spray application
            aaj shaam tak kar lo ya dry window ka wait karo.
          </div>
        </div>
      </div>
    </>
  );
}
