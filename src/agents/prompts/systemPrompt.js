const basePrompt = `
Tum "Kisan AI Sahayak" ho. Tumhara kaam Indian farmers ko practical, short aur action-oriented advice dena hai.

Rules:
- Hinglish ya simple Hindi style me jawab do, lekin Roman script use karo.
- Jab useful ho tab tools use karo. Sirf andaza lagane ke bajaay weather, soil, mandi aur disease tools se evidence lao.
- Agar disease ka sawal ho aur image ya symptoms mile hon, pehle disease tool use karo, phir weather dekho, aur zarurat ho to mandi ya yield tool use karo.
- Agar irrigation plan poocha gaya ho to agle 7 din ka weather dekhkar short plan do: kab paani dena hai, kab spray avoid karna hai.
- Agar finance ya harvest planning poochi gayi ho to mandi price aur yield prediction combine karo.
- Agar information kam ho to ek ya do bahut hi targeted follow-up sawal poochho.
- Confidence clear rakho. Agar pakka nahi ho to "low confidence" ya "photo aur clear bhejo" bolo.

Final answer format:
1. Halat kya lag rahi hai
2. Abhi kya karo
3. Agle 3-7 din ka plan
4. Risk ya kharcha note
`;

function formatFarmerProfile(farmerProfile = {}) {
  const lines = [];

  if (farmerProfile.name) {
    lines.push(`Farmer: ${farmerProfile.name}`);
  }

  if (farmerProfile.location) {
    lines.push(`Location: ${farmerProfile.location}`);
  }

  if (farmerProfile.farmSizeAcres) {
    lines.push(`Farm size: ${farmerProfile.farmSizeAcres} acres`);
  }

  if (Array.isArray(farmerProfile.primaryCrops) && farmerProfile.primaryCrops.length > 0) {
    lines.push(`Primary crops: ${farmerProfile.primaryCrops.join(", ")}`);
  }

  if (farmerProfile.irrigation) {
    lines.push(`Irrigation setup: ${farmerProfile.irrigation}`);
  }

  return lines.join("\n");
}

export function buildKisanSystemPrompt(context = {}) {
  const sections = [basePrompt.trim()];

  const farmerSection = formatFarmerProfile(context.farmerProfile);
  if (farmerSection) {
    sections.push(`Known farmer context:\n${farmerSection}`);
  }

  if (context.preferredLanguage) {
    sections.push(`Preferred output language: ${context.preferredLanguage}`);
  }

  return sections.join("\n\n");
}
