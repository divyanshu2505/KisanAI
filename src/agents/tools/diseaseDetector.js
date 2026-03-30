function normalizeText(value) {
  return String(value ?? "").toLowerCase();
}

function decideDisease(symptomText) {
  const text = normalizeText(symptomText);

  if (text.includes("rust") || text.includes("orange") || text.includes("yellow spots")) {
    return {
      disease: "Leaf Rust",
      confidence: 0.83,
      severity: "medium",
      evidence: ["orange or yellow pustules", "rust-like pattern on leaf surface"],
      likelyCauses: ["humid conditions", "susceptible crop variety"],
      actionPlan: [
        "Morning me infected leaves inspect karo aur hotspot mark karo.",
        "Rain ke turant pehle spray avoid karo; dry window me fungicide plan karo.",
        "Field me excess nitrogen ho to next top-dressing ko thoda balance karo."
      ]
    };
  }

  if (text.includes("powder") || text.includes("white layer") || text.includes("powdery")) {
    return {
      disease: "Powdery Mildew",
      confidence: 0.79,
      severity: "medium",
      evidence: ["white powder-like growth", "leaf surface coating"],
      likelyCauses: ["poor airflow", "warm dry day followed by cool nights"],
      actionPlan: [
        "Affected canopy ko closely inspect karo.",
        "Recommended fungicide ko label dose par apply karo.",
        "Dense crop canopy ho to irrigation aur humidity management pe dhyan do."
      ]
    };
  }

  if (text.includes("brown spots") || text.includes("blight") || text.includes("concentric")) {
    return {
      disease: "Leaf Blight",
      confidence: 0.76,
      severity: "medium",
      evidence: ["brown lesions", "spreading necrotic spots"],
      likelyCauses: ["leaf wetness", "infected residue"],
      actionPlan: [
        "Bahut zyada affected leaves alag karo agar practical ho.",
        "Spray timing ko rain-free period me shift karo.",
        "Water splash kam karne ke liye overhead irrigation temporarily avoid karo."
      ]
    };
  }

  if (text.includes("wilt") || text.includes("root rot") || text.includes("drooping")) {
    return {
      disease: "Root Rot / Wilt Stress",
      confidence: 0.72,
      severity: "high",
      evidence: ["wilting canopy", "possible root damage"],
      likelyCauses: ["waterlogging", "soil-borne infection"],
      actionPlan: [
        "Field ke low-lying patches check karo aur drainage improve karo.",
        "Healthy aur affected plants ke roots compare karo.",
        "Biological ya chemical drench local recommendation ke hisaab se consider karo."
      ]
    };
  }

  if (text.includes("curl") || text.includes("sticky") || text.includes("aphid")) {
    return {
      disease: "Sap Sucking Pest Stress",
      confidence: 0.74,
      severity: "medium",
      evidence: ["leaf curl", "sticky residue or honeydew"],
      likelyCauses: ["aphids or whiteflies", "rapid pest multiplication"],
      actionPlan: [
        "Leaf underside inspect karo.",
        "Beneficial insects visible hon to selective treatment use karo.",
        "Severe infestation ho to threshold-based spray plan follow karo."
      ]
    };
  }

  return {
    disease: "General Crop Stress",
    confidence: 0.44,
    severity: "low",
    evidence: ["symptoms are not conclusive from current input"],
    likelyCauses: ["nutrient imbalance", "water stress", "early disease symptoms"],
    actionPlan: [
      "Ek clear close-up photo bhejo.",
      "Yellowing, spots, curl ya wilting jaise exact symptoms batao.",
      "Recent weather aur spray history share karo for better accuracy."
    ]
  };
}

export function assessDiseaseRisk(input = {}) {
  const symptomText = [
    input.crop,
    input.symptoms,
    input.observations,
    input.location,
    input.imageHint
  ]
    .filter(Boolean)
    .join(" ");

  const decision = decideDisease(symptomText);

  return {
    ...decision,
    crop: input.crop ?? "Unknown crop",
    note: input.image_base64
      ? "Image attached hai, lekin current local fallback symptom heuristics use kar raha hai. Real image vision model plug karoge to accuracy aur better hogi."
      : "No image supplied, symptom-text based estimation used."
  };
}

export function createDiseaseDetectorTool({ imageInspector } = {}) {
  return {
    definition: {
      name: "check_disease",
      description: "Fasal ki image ya symptom description se possible disease ya stress identify karo.",
      input_schema: {
        type: "object",
        properties: {
          crop: { type: "string" },
          symptoms: { type: "string" },
          observations: { type: "string" },
          location: { type: "string" },
          image_base64: { type: "string" },
          imageHint: { type: "string" }
        }
      }
    },
    async execute(input = {}) {
      if (imageInspector) {
        const result = await imageInspector(input);
        if (result) {
          return result;
        }
      }

      return assessDiseaseRisk(input);
    }
  };
}
