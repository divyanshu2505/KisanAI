import { buildKisanSystemPrompt } from "./prompts/systemPrompt.js";
import { createAnthropicService, buildUserContent } from "../services/anthropicService.js";
import { createDiseaseDetectorTool } from "./tools/diseaseDetector.js";
import { createSoilAnalyzerTool } from "./tools/soilAnalyzer.js";
import { createWeatherTool } from "./tools/weatherTool.js";
import { createYieldPredictorTool } from "./tools/yieldPredictor.js";
import { createMandiPriceTool } from "./tools/mandiPriceTool.js";

function formatStructuredContext({ farmerProfile, crop, location, soilProfile }) {
  const lines = [];

  if (location || farmerProfile?.location) {
    lines.push(`Field location: ${location ?? farmerProfile.location}`);
  }

  if (crop) {
    lines.push(`Current crop: ${crop}`);
  }

  if (soilProfile) {
    lines.push(`Soil profile: ${JSON.stringify(soilProfile)}`);
  }

  if (farmerProfile?.farmSizeAcres) {
    lines.push(`Farm size: ${farmerProfile.farmSizeAcres} acres`);
  }

  return lines.join("\n");
}

function extractText(content = []) {
  if (typeof content === "string") {
    return content;
  }

  return content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();
}

function serializeToolResult(result) {
  return typeof result === "string" ? result : JSON.stringify(result);
}

function buildConversationUserMessage(userMessage, runOptions) {
  const contextBlock = formatStructuredContext(runOptions);
  const text = [userMessage, contextBlock].filter(Boolean).join("\n\n");

  return {
    role: "user",
    content: buildUserContent({
      text,
      imageBase64: runOptions.imageBase64,
      mediaType: runOptions.mediaType
    })
  };
}

export function createKisanAgent(options = {}) {
  const anthropicService = options.anthropicService ?? createAnthropicService(options.anthropicConfig);
  const toolKit = [
    createDiseaseDetectorTool({ imageInspector: options.imageInspector }),
    createSoilAnalyzerTool(),
    createWeatherTool({ weatherService: options.weatherService }),
    createYieldPredictorTool(),
    createMandiPriceTool({ mandiService: options.mandiService })
  ];

  const toolDefinitions = toolKit.map((tool) => tool.definition);
  const toolMap = new Map(toolKit.map((tool) => [tool.definition.name, tool.execute]));

  async function executeTool(name, input) {
    const tool = toolMap.get(name);

    if (!tool) {
      throw new Error(`Unknown Kisan tool: ${name}`);
    }

    return tool(input);
  }

  async function run(userMessage, runOptions = {}) {
    const maxIterations = runOptions.maxIterations ?? 6;
    const messages = [...(runOptions.history ?? []), buildConversationUserMessage(userMessage, runOptions)];
    const toolRuns = [];

    for (let iteration = 0; iteration < maxIterations; iteration += 1) {
      const response = await anthropicService.createMessage({
        model: runOptions.model,
        maxTokens: runOptions.maxTokens,
        temperature: runOptions.temperature,
        system: buildKisanSystemPrompt(runOptions),
        tools: toolDefinitions,
        messages
      });

      messages.push({
        role: "assistant",
        content: response.content
      });

      const toolRequests = response.content.filter((block) => block.type === "tool_use");
      if (toolRequests.length === 0 || response.stop_reason === "end_turn") {
        return {
          text: extractText(response.content),
          stopReason: response.stop_reason,
          rawResponse: response,
          toolRuns,
          conversation: messages
        };
      }

      const toolResults = await Promise.all(
        toolRequests.map(async (toolCall) => {
          const output = await executeTool(toolCall.name, toolCall.input);
          const entry = {
            id: toolCall.id,
            name: toolCall.name,
            input: toolCall.input,
            output
          };
          toolRuns.push(entry);
          return {
            type: "tool_result",
            tool_use_id: toolCall.id,
            content: serializeToolResult(output)
          };
        })
      );

      messages.push({
        role: "user",
        content: toolResults
      });
    }

    throw new Error("Kisan agent max iterations hit. Model kept requesting tools without final answer.");
  }

  return {
    tools: toolDefinitions,
    executeTool,
    run
  };
}
