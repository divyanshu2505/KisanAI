const MOCK_PRICES = {
  gehu: { crop: "Gehu", basePrice: 2275, unit: "quintal" },
  wheat: { crop: "Gehu", basePrice: 2275, unit: "quintal" },
  dhan: { crop: "Dhan", basePrice: 2350, unit: "quintal" },
  paddy: { crop: "Dhan", basePrice: 2350, unit: "quintal" },
  sarson: { crop: "Sarson", basePrice: 5760, unit: "quintal" },
  cotton: { crop: "Cotton", basePrice: 7020, unit: "quintal" },
  chana: { crop: "Chana", basePrice: 5440, unit: "quintal" },
  bajra: { crop: "Bajra", basePrice: 2550, unit: "quintal" }
};

function getEnv() {
  if (typeof import.meta !== "undefined" && import.meta.env) {
    return import.meta.env;
  }

  return {};
}

function normalizeCrop(crop = "") {
  return crop.trim().toLowerCase();
}

function seededVariation(seedText) {
  let total = 0;
  const input = `${seedText}-${new Date().toISOString().slice(0, 10)}`;

  for (let index = 0; index < input.length; index += 1) {
    total += input.charCodeAt(index) * (index + 3);
  }

  return (total % 15) - 7;
}

function buildMockPrice({ crop, state = "Haryana", market = "Dadri" }) {
  const normalizedCrop = normalizeCrop(crop);
  const base = MOCK_PRICES[normalizedCrop] ?? {
    crop: crop || "General crop",
    basePrice: 2800,
    unit: "quintal"
  };

  const delta = seededVariation(`${normalizedCrop}-${state}-${market}`) * 22;
  const price = Math.max(1200, base.basePrice + delta);
  const trend = delta > 40 ? "up" : delta < -40 ? "down" : "stable";

  return {
    source: "mock",
    crop: base.crop,
    state,
    market,
    unit: base.unit,
    pricePerUnitInr: price,
    trend,
    recommendation:
      trend === "up"
        ? "Bhav thoda strong hai, quality achhi ho to staged selling consider karo."
        : trend === "down"
          ? "Bhav soft hai, storage possible ho to 3-5 din wait karna useful ho sakta hai."
          : "Bhav stable hai, cash flow need ke hisaab se partial sale theek rahega."
  };
}

export async function getMandiPrice({ crop, state, market } = {}) {
  const env = getEnv();
  const mandiApiUrl = env.VITE_MANDI_API_URL;

  if (!mandiApiUrl) {
    return buildMockPrice({ crop, state, market });
  }

  try {
    const url = new URL(mandiApiUrl);
    if (crop) {
      url.searchParams.set("crop", crop);
    }
    if (state) {
      url.searchParams.set("state", state);
    }
    if (market) {
      url.searchParams.set("market", market);
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Mandi request failed (${response.status})`);
    }

    const data = await response.json();
    return {
      source: "api",
      crop: data.crop ?? crop,
      state: data.state ?? state,
      market: data.market ?? market,
      unit: data.unit ?? "quintal",
      pricePerUnitInr: data.pricePerUnitInr ?? data.price ?? 0,
      trend: data.trend ?? "stable",
      recommendation:
        data.recommendation ??
        "API response mila hai. Is bhav ko storage, transport aur immediate cash need ke saath compare karke sale plan banao."
    };
  } catch (error) {
    return buildMockPrice({ crop, state, market });
  }
}
