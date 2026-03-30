const CROP_BASELINES = {
  gehu: 19,
  wheat: 19,
  dhan: 23,
  paddy: 23,
  sarson: 8,
  chana: 7.5,
  cotton: 10
};

function normalizeCrop(crop = "") {
  return crop.trim().toLowerCase();
}

function cropBaseline(crop) {
  return CROP_BASELINES[normalizeCrop(crop)] ?? 12;
}

function factorFromSoilScore(score = 70) {
  if (score >= 85) {
    return 1.08;
  }
  if (score >= 70) {
    return 1;
  }
  if (score >= 55) {
    return 0.9;
  }
  return 0.8;
}

function factorFromDiseaseRisk(risk = "medium") {
  const normalized = String(risk).toLowerCase();
  if (normalized === "low") {
    return 1;
  }
  if (normalized === "high") {
    return 0.78;
  }
  return 0.9;
}

function factorFromRainfall(rainfall = 18) {
  if (rainfall >= 10 && rainfall <= 35) {
    return 1;
  }
  if (rainfall < 10) {
    return 0.92;
  }
  return 0.88;
}

export function estimateYield(input = {}) {
  const acreage = Number(input.acreage ?? 1);
  const soilScore = Number(input.soil_score ?? input.soilScore ?? 70);
  const rainfallForecastMm = Number(input.rainfall_forecast_mm ?? input.rainfallForecastMm ?? 18);
  const historicalYield = Number(input.historical_yield ?? input.historicalYield ?? 0);
  const baseYield = cropBaseline(input.crop);
  const irrigationAccess = Boolean(input.irrigation_access ?? input.irrigationAccess);
  const marketPrice = Number(input.market_price ?? input.marketPrice ?? 0);

  let predictedYieldPerAcre =
    baseYield *
    factorFromSoilScore(soilScore) *
    factorFromDiseaseRisk(input.disease_risk ?? input.diseaseRisk) *
    factorFromRainfall(rainfallForecastMm) *
    (irrigationAccess ? 1.05 : 0.95);

  if (historicalYield > 0) {
    predictedYieldPerAcre = historicalYield * 0.45 + predictedYieldPerAcre * 0.55;
  }

  const totalYieldQuintal = Number((predictedYieldPerAcre * acreage).toFixed(1));
  const confidenceSignals = [
    soilScore ? 1 : 0,
    rainfallForecastMm ? 1 : 0,
    historicalYield ? 1 : 0,
    input.disease_risk || input.diseaseRisk ? 1 : 0,
    irrigationAccess ? 1 : 0
  ].reduce((sum, value) => sum + value, 0);
  const confidence = Math.min(0.92, 0.42 + confidenceSignals * 0.1);

  return {
    crop: input.crop ?? "General crop",
    acreage,
    predicted_yield_per_acre_quintal: Number(predictedYieldPerAcre.toFixed(1)),
    predicted_total_yield_quintal: totalYieldQuintal,
    revenue_estimate_inr: marketPrice > 0 ? Math.round(totalYieldQuintal * marketPrice) : undefined,
    confidence: Number(confidence.toFixed(2)),
    drivers: [
      `soil score ${Math.round(soilScore)}`,
      `rainfall forecast ${Math.round(rainfallForecastMm)} mm`,
      irrigationAccess ? "irrigation available" : "limited irrigation",
      `disease risk ${input.disease_risk ?? input.diseaseRisk ?? "medium"}`
    ]
  };
}

export function createYieldPredictorTool() {
  return {
    definition: {
      name: "predict_yield",
      description: "Crop yield aur possible revenue ka estimate banao using acreage, soil score aur risks.",
      input_schema: {
        type: "object",
        properties: {
          crop: { type: "string" },
          acreage: { type: "number" },
          historical_yield: { type: "number" },
          soil_score: { type: "number" },
          disease_risk: { type: "string" },
          rainfall_forecast_mm: { type: "number" },
          irrigation_access: { type: "boolean" },
          market_price: { type: "number" }
        }
      }
    },
    async execute(input = {}) {
      return estimateYield(input);
    }
  };
}
