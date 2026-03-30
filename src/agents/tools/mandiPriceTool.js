import { getMandiPrice } from "../../services/mandiService.js";

export function createMandiPriceTool({ mandiService = getMandiPrice } = {}) {
  return {
    definition: {
      name: "get_mandi_price",
      description: "Crop ke current mandi bhav aur selling suggestion lao.",
      input_schema: {
        type: "object",
        properties: {
          crop: { type: "string" },
          state: { type: "string" },
          market: { type: "string" }
        }
      }
    },
    async execute(input = {}) {
      return mandiService(input);
    }
  };
}
