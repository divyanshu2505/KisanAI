export const DEFAULT_ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
export const DEFAULT_ANTHROPIC_MODEL = "claude-3-5-sonnet-latest";

function getEnv() {
  if (typeof import.meta !== "undefined" && import.meta.env) {
    return import.meta.env;
  }

  if (typeof process !== "undefined" && process.env) {
    return process.env;
  }

  return {};
}

function isBrowserRuntime() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

export function buildUserContent({ text, imageBase64, mediaType = "image/jpeg" }) {
  const blocks = [];

  if (imageBase64) {
    blocks.push({
      type: "image",
      source: {
        type: "base64",
        media_type: mediaType,
        data: imageBase64
      }
    });
  }

  if (text && text.trim()) {
    blocks.push({
      type: "text",
      text: text.trim()
    });
  }

  if (blocks.length === 1 && blocks[0].type === "text") {
    return blocks[0].text;
  }

  return blocks;
}

export function createAnthropicService(config = {}) {
  const env = getEnv();
  const browserProxyDefault = isBrowserRuntime() ? "/api/ai/chat" : "";
  const resolvedConfig = {
    apiKey: config.apiKey ?? env.VITE_ANTHROPIC_API_KEY ?? env.ANTHROPIC_API_KEY ?? "",
    model: config.model ?? env.VITE_ANTHROPIC_MODEL ?? env.ANTHROPIC_MODEL ?? DEFAULT_ANTHROPIC_MODEL,
    baseUrl: config.baseUrl ?? DEFAULT_ANTHROPIC_API_URL,
    proxyUrl: config.proxyUrl ?? env.VITE_ANTHROPIC_PROXY_URL ?? browserProxyDefault,
    apiVersion: config.apiVersion ?? "2023-06-01",
    allowBrowserApiKey:
      config.allowBrowserApiKey ?? String(env.VITE_ALLOW_BROWSER_ANTHROPIC).toLowerCase() === "true",
    maxTokens: config.maxTokens ?? 1400,
    temperature: config.temperature ?? 0.2
  };

  async function createMessage(params) {
    const url = params.proxyUrl ?? resolvedConfig.proxyUrl ?? resolvedConfig.baseUrl;
    const apiKey = params.apiKey ?? resolvedConfig.apiKey;
    const usingProxy = url !== resolvedConfig.baseUrl;

    if (!usingProxy && !apiKey) {
      throw new Error(
        "Anthropic API key missing. Add VITE_ANTHROPIC_API_KEY or route requests through VITE_ANTHROPIC_PROXY_URL."
      );
    }

    if (isBrowserRuntime() && apiKey && !usingProxy && !resolvedConfig.allowBrowserApiKey) {
      throw new Error(
        "Browser-side Anthropic API key use is disabled. Set VITE_ALLOW_BROWSER_ANTHROPIC=true only for demos, or use a backend proxy."
      );
    }

    const headers = {
      "Content-Type": "application/json"
    };

    if (!usingProxy || apiKey) {
      headers["anthropic-version"] = resolvedConfig.apiVersion;
    }

    if (!usingProxy && apiKey) {
      headers["x-api-key"] = apiKey;
    }

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: params.model ?? resolvedConfig.model,
        max_tokens: params.maxTokens ?? resolvedConfig.maxTokens,
        temperature: params.temperature ?? resolvedConfig.temperature,
        system: params.system,
        messages: params.messages,
        tools: params.tools
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Anthropic request failed (${response.status}): ${errorText}`);
    }

    return response.json();
  }

  return {
    config: resolvedConfig,
    createMessage
  };
}
