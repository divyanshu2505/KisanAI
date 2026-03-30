import { startTransition, useRef, useState } from "react";
import { createKisanAgent } from "../agents/KisanAgent.js";

const quickQuestions = [
  "Mere gehu me peele dhabbe aa rahe hain, kya karun?",
  "Is hafte ka irrigation plan bana do.",
  "Meri mitti report dekhkar fertilizer suggestion do.",
  "Sarson abhi bechun ya 4 din wait karun?"
];

function makeId(prefix) {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function initialMessages() {
  return [
    {
      id: makeId("assistant"),
      role: "assistant",
      text:
        "Namaste! Main Kisan AI Sahayak hoon. Aap crop disease, soil report, mandi bhav, irrigation plan ya harvest prediction pooch sakte ho."
    }
  ];
}

export function useAI({ farmerProfile, agentOptions } = {}) {
  const agentRef = useRef(agentOptions?.agent ?? createKisanAgent(agentOptions));
  const conversationRef = useRef([]);
  const [messages, setMessages] = useState(initialMessages);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toolRuns, setToolRuns] = useState([]);
  const [latestSoilReport, setLatestSoilReport] = useState(null);

  async function askQuestion(question, extra = {}) {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      return;
    }

    const userMessage = {
      id: makeId("user"),
      role: "user",
      text: trimmedQuestion,
      imagePreview: extra.imagePreview
    };

    startTransition(() => {
      setMessages((current) => [...current, userMessage]);
    });

    setLoading(true);
    setError("");

    try {
      const result = await agentRef.current.run(trimmedQuestion, {
        history: conversationRef.current,
        farmerProfile,
        crop: extra.crop,
        location: extra.location ?? farmerProfile?.location,
        soilProfile: extra.soilProfile,
        imageBase64: extra.imageBase64,
        mediaType: extra.mediaType,
        preferredLanguage: "Roman Hindi"
      });

      conversationRef.current = result.conversation;
      setToolRuns(result.toolRuns);

      const soilRun = result.toolRuns.find((run) => run.name === "analyze_soil");
      if (soilRun) {
        setLatestSoilReport(soilRun.output);
      }

      startTransition(() => {
        setMessages((current) => [
          ...current,
          {
            id: makeId("assistant"),
            role: "assistant",
            text: result.text || "Main tool data dekh chuka hoon, lekin final text empty aaya. Dobara poochho ya thoda aur context do.",
            toolRuns: result.toolRuns
          }
        ]);
      });
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : "Unknown AI error";
      setError(message);

      startTransition(() => {
        setMessages((current) => [
          ...current,
          {
            id: makeId("assistant"),
            role: "assistant",
            text: `AI request fail hui: ${message}`
          }
        ]);
      });
    } finally {
      setLoading(false);
    }
  }

  async function analyzeSoil(soilProfile, crop) {
    await askQuestion("Meri mitti ka analysis karo aur short fertilizer + irrigation suggestion do.", {
      soilProfile,
      crop
    });
  }

  function resetConversation() {
    conversationRef.current = [];
    setMessages(initialMessages());
    setToolRuns([]);
    setLatestSoilReport(null);
    setError("");
  }

  return {
    messages,
    loading,
    error,
    quickQuestions,
    toolRuns,
    latestSoilReport,
    askQuestion,
    analyzeSoil,
    resetConversation
  };
}
