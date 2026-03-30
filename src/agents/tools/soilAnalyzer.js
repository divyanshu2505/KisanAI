function toNumber(value) {
  if (value === null || value === undefined || value === "") {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function rankBand(value, thresholds) {
  if (value === undefined) {
    return "unknown";
  }

  if (value < thresholds.low) {
    return "low";
  }

  if (value > thresholds.high) {
    return "high";
  }

  return "balanced";
}

export function analyzeSoilProfile(input = {}) {
  const crop = input.crop ?? "General crop";
  const ph = toNumber(input.ph);
  const nitrogen = toNumber(input.nitrogen);
  const phosphorus = toNumber(input.phosphorus);
  const potassium = toNumber(input.potassium);
  const moisture = toNumber(input.moisture);
  const organicMatter = toNumber(input.organicMatter ?? input.organic_matter);
  const ec = toNumber(input.ec);

  let soilScore = 100;
  const recommendations = [];

  const phStatus =
    ph === undefined
      ? "unknown"
      : ph < 6.2
        ? "acidic"
        : ph > 7.8
          ? "alkaline"
          : "good";

  if (phStatus === "acidic") {
    soilScore -= 12;
    recommendations.push("pH acidic lag raha hai, lime ya local amendment recommendation check karo.");
  }

  if (phStatus === "alkaline") {
    soilScore -= 12;
    recommendations.push("pH alkaline hai, micronutrient lockup ho sakta hai. Sulphur ya organic matter support socho.");
  }

  const nitrogenBand = rankBand(nitrogen, { low: 40, high: 90 });
  const phosphorusBand = rankBand(phosphorus, { low: 18, high: 42 });
  const potassiumBand = rankBand(potassium, { low: 140, high: 320 });
  const moistureBand = rankBand(moisture, { low: 18, high: 38 });
  const organicMatterBand = rankBand(organicMatter, { low: 0.75, high: 1.8 });

  if (nitrogenBand === "low") {
    soilScore -= 10;
    recommendations.push("Nitrogen low hai. Split top-dressing ya compost integration useful rahega.");
  }

  if (phosphorusBand === "low") {
    soilScore -= 8;
    recommendations.push("Phosphorus low hai. Root support ke liye basal P source pe focus karo.");
  }

  if (potassiumBand === "low") {
    soilScore -= 8;
    recommendations.push("Potassium low hai. Stress tolerance aur grain fill ke liye K balance improve karo.");
  }

  if (moistureBand === "low") {
    soilScore -= 9;
    recommendations.push("Soil moisture low hai. Irrigation scheduling tighten karo.");
  }

  if (moistureBand === "high") {
    soilScore -= 6;
    recommendations.push("Moisture high hai. Waterlogging aur fungal risk se bachne ke liye drainage dekho.");
  }

  if (organicMatterBand === "low") {
    soilScore -= 7;
    recommendations.push("Organic matter low hai. FYM, compost ya residue retention add karo.");
  }

  if (ec !== undefined && ec > 1.8) {
    soilScore -= 7;
    recommendations.push("EC elevated hai. Salt build-up monitor karo aur leaching plan dekho.");
  }

  if (recommendations.length === 0) {
    recommendations.push("Soil profile kaafi balanced lag raha hai. Bas crop stage ke hisaab se irrigation aur nutrient timing maintain rakho.");
  }

  return {
    crop,
    soil_score: Math.max(35, Math.round(soilScore)),
    ph,
    ph_status: phStatus,
    nitrogen,
    nitrogen_status: nitrogenBand,
    phosphorus,
    phosphorus_status: phosphorusBand,
    potassium,
    potassium_status: potassiumBand,
    moisture,
    moisture_status: moistureBand,
    organic_matter: organicMatter,
    organic_matter_status: organicMatterBand,
    ec,
    status: soilScore >= 80 ? "strong" : soilScore >= 65 ? "watch" : "needs_attention",
    recommendations
  };
}

export function createSoilAnalyzerTool() {
  return {
    definition: {
      name: "analyze_soil",
      description: "Soil pH, NPK, moisture aur organic matter se soil health summary banao.",
      input_schema: {
        type: "object",
        properties: {
          crop: { type: "string" },
          ph: { type: "number" },
          nitrogen: { type: "number" },
          phosphorus: { type: "number" },
          potassium: { type: "number" },
          moisture: { type: "number" },
          organicMatter: { type: "number" },
          ec: { type: "number" }
        }
      }
    },
    async execute(input = {}) {
      return analyzeSoilProfile(input);
    }
  };
}
