import { Router } from "express";
import { getCollection } from "../db.js";

const router = Router();

router.post("/chat", async (req, res) => {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "ANTHROPIC_API_KEY missing in server env."
      });
    }

    const model = req.body.model || process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-latest";
    const payload = {
      model,
      max_tokens: req.body.maxTokens ?? 1400,
      temperature: req.body.temperature ?? 0.2,
      system: req.body.system,
      messages: req.body.messages,
      tools: req.body.tools
    };

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01",
        "x-api-key": apiKey
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    // Log to MongoDB if available — don't let logging failures crash the response
    try {
      const chatSessions = await getCollection("chat_sessions");
      await chatSessions.insertOne({
        createdAt: new Date(),
        model,
        messageCount: Array.isArray(req.body.messages) ? req.body.messages.length : 0,
        stopReason: data.stop_reason ?? null
      });
    } catch (dbError) {
      // MongoDB not available — silently skip logging
      console.warn("Chat log skipped (DB unavailable):", dbError.message ?? dbError);
    }

    return res.json(data);
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "AI proxy failed"
    });
  }
});

export default router;
