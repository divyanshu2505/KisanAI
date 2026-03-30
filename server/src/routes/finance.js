import { Router } from "express";
import { getCollection } from "../db.js";

const router = Router();

router.get("/entries", async (_req, res) => {
  try {
    const entries = await getCollection("finance_entries");
    const result = await entries.find({}).sort({ date: -1, createdAt: -1 }).limit(100).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to load finance entries"
    });
  }
});

router.post("/entries", async (req, res) => {
  try {
    const entries = await getCollection("finance_entries");
    const document = {
      type: req.body.type || "expense",
      category: req.body.category || "general",
      amount: Number(req.body.amount || 0),
      note: req.body.note || "",
      date: req.body.date || new Date().toISOString().slice(0, 10),
      createdAt: new Date()
    };

    const result = await entries.insertOne(document);
    res.status(201).json({
      _id: result.insertedId,
      ...document
    });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to save finance entry"
    });
  }
});

export default router;
