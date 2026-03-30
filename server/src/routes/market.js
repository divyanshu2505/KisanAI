import { Router } from "express";
import { getCollection } from "../db.js";

const router = Router();

router.get("/listings", async (_req, res) => {
  try {
    const listings = await getCollection("marketplace_listings");
    const result = await listings.find({}).sort({ createdAt: -1 }).limit(100).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to load marketplace listings"
    });
  }
});

router.post("/listings", async (req, res) => {
  try {
    const listings = await getCollection("marketplace_listings");
    const document = {
      title: req.body.title || "Untitled listing",
      type: req.body.type || "sell",
      crop: req.body.crop || "",
      quantity: req.body.quantity || "",
      priceHint: req.body.priceHint || "",
      location: req.body.location || "",
      contactName: req.body.contactName || "",
      createdAt: new Date()
    };

    const result = await listings.insertOne(document);
    res.status(201).json({
      _id: result.insertedId,
      ...document
    });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to save marketplace listing"
    });
  }
});

export default router;
