import { getWeatherForecast } from "../../services/weatherService.js";

function buildWeatherAdvice(forecast) {
  const rainyDays = forecast.daily.filter((day) => day.rainfallMm >= 5);
  const sprayWindow = forecast.daily
    .filter((day) => day.rainfallMm <= 2 && day.windKph <= 18)
    .slice(0, 2)
    .map((day) => day.date);
  const irrigationWindow = forecast.daily
    .filter((day) => day.rainfallMm < 2 && day.maxTempC >= 28)
    .slice(0, 2)
    .map((day) => day.date);

  const advisories = [];

  if (rainyDays.length > 0) {
    advisories.push(`Rain expected on ${rainyDays.map((day) => day.date).join(", ")}. Fungicide ya harvest timing adjust karo.`);
  } else {
    advisories.push("Agla week mostly dry lag raha hai, irrigation scheduling kaafi important hogi.");
  }

  advisories.push(
    sprayWindow.length > 0
      ? `Best spray window: ${sprayWindow.join(", ")}`
      : "Clear spray window limited hai, wind aur rain ko dekhkar hi plan banao."
  );

  advisories.push(
    irrigationWindow.length > 0
      ? `High irrigation demand days: ${irrigationWindow.join(", ")}`
      : "Immediate extra irrigation pressure low lag raha hai."
  );

  return {
    spray_window: sprayWindow,
    irrigation_window: irrigationWindow,
    advisories
  };
}

export function createWeatherTool({ weatherService = getWeatherForecast } = {}) {
  return {
    definition: {
      name: "get_weather",
      description: "Field location ke liye 7 din ka weather forecast aur farming advisories lao.",
      input_schema: {
        type: "object",
        properties: {
          location: { type: "string" },
          lat: { type: "number" },
          lon: { type: "number" },
          days: { type: "number" }
        }
      }
    },
    async execute(input = {}) {
      const forecast = await weatherService(input);
      return {
        ...forecast,
        ...buildWeatherAdvice(forecast)
      };
    }
  };
}
