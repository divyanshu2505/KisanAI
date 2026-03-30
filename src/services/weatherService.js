function average(values = []) {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function weatherCodeToText(code) {
  const map = {
    0: "clear",
    1: "mostly clear",
    2: "partly cloudy",
    3: "cloudy",
    45: "fog",
    48: "fog",
    51: "light drizzle",
    53: "drizzle",
    55: "dense drizzle",
    61: "light rain",
    63: "rain",
    65: "heavy rain",
    71: "light snow",
    73: "snow",
    75: "heavy snow",
    80: "showers",
    81: "rain showers",
    82: "heavy showers",
    95: "thunderstorm"
  };

  return map[code] ?? "mixed weather";
}

async function geocodeLocation(location) {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", location);
  url.searchParams.set("count", "1");
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding failed (${response.status})`);
  }

  const data = await response.json();
  const result = data.results?.[0];

  if (!result) {
    throw new Error(`Location not found for "${location}"`);
  }

  return {
    latitude: result.latitude,
    longitude: result.longitude,
    name: [result.name, result.admin1, result.country].filter(Boolean).join(", ")
  };
}

function buildMockWeatherForecast({ location = "Unknown location", days = 7, latitude, longitude }) {
  const today = new Date();
  const daily = Array.from({ length: days }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);

    return {
      date: date.toISOString().slice(0, 10),
      maxTempC: 28 + (index % 3) * 2,
      minTempC: 18 + (index % 2),
      rainfallMm: index === 1 ? 8 : index === 4 ? 14 : index % 2 === 0 ? 1.5 : 0,
      windKph: 10 + index * 1.8,
      condition: index === 1 || index === 4 ? "rain showers" : "partly cloudy"
    };
  });

  const rainyDays = daily.filter((day) => day.rainfallMm >= 5);
  const totalRainfall = daily.reduce((sum, day) => sum + day.rainfallMm, 0);

  return {
    source: "mock",
    location,
    latitude,
    longitude,
    issuedAt: new Date().toISOString(),
    summary: `${rainyDays.length} rainy day(s), ${Math.round(totalRainfall)} mm total rainfall expected in next ${days} days.`,
    daily,
    riskSignals: [
      rainyDays.length > 0 ? "Fungal disease risk can rise after wet days." : "No major rain cluster expected.",
      average(daily.map((day) => day.maxTempC)) > 30
        ? "High daytime heat may increase irrigation demand."
        : "Temperature is moderate for field work."
    ]
  };
}

export async function getWeatherForecast({ location, lat, lon, days = 7 } = {}) {
  try {
    let resolvedLatitude = lat;
    let resolvedLongitude = lon;
    let resolvedLocation = location;

    if ((!resolvedLatitude || !resolvedLongitude) && location) {
      const geocoded = await geocodeLocation(location);
      resolvedLatitude = geocoded.latitude;
      resolvedLongitude = geocoded.longitude;
      resolvedLocation = geocoded.name;
    }

    if (!resolvedLatitude || !resolvedLongitude) {
      return buildMockWeatherForecast({ location: resolvedLocation, days, latitude: lat, longitude: lon });
    }

    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(resolvedLatitude));
    url.searchParams.set("longitude", String(resolvedLongitude));
    url.searchParams.set("forecast_days", String(days));
    url.searchParams.set("daily", "temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode,windspeed_10m_max");
    url.searchParams.set("timezone", "auto");

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Forecast failed (${response.status})`);
    }

    const data = await response.json();
    const daily = data.daily?.time?.map((date, index) => ({
      date,
      maxTempC: Number(data.daily.temperature_2m_max[index]?.toFixed?.(1) ?? data.daily.temperature_2m_max[index]),
      minTempC: Number(data.daily.temperature_2m_min[index]?.toFixed?.(1) ?? data.daily.temperature_2m_min[index]),
      rainfallMm: Number(data.daily.precipitation_sum[index] ?? 0),
      windKph: Number(data.daily.windspeed_10m_max[index] ?? 0),
      condition: weatherCodeToText(data.daily.weathercode[index])
    })) ?? [];

    const totalRainfall = daily.reduce((sum, day) => sum + day.rainfallMm, 0);
    const rainyDays = daily.filter((day) => day.rainfallMm >= 5);

    return {
      source: "open-meteo",
      location: resolvedLocation,
      latitude: resolvedLatitude,
      longitude: resolvedLongitude,
      issuedAt: new Date().toISOString(),
      summary: `${rainyDays.length} rainy day(s), ${Math.round(totalRainfall)} mm rainfall over next ${days} days.`,
      daily,
      riskSignals: [
        rainyDays.length >= 2 ? "Multiple rainy days may delay spray or harvest operations." : "Rainfall spread looks manageable.",
        average(daily.map((day) => day.windKph)) > 20
          ? "Windy conditions can reduce spray efficiency."
          : "Wind looks acceptable for field operations on calm days."
      ]
    };
  } catch (error) {
    return buildMockWeatherForecast({ location, days, latitude: lat, longitude: lon });
  }
}
