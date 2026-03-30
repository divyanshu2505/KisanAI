import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { connectToDatabase } from "./db.js";
import aiRoutes from "./routes/ai.js";
import financeRoutes from "./routes/finance.js";
import marketRoutes from "./routes/market.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 5000);
const corsOrigin = process.env.CORS_ORIGIN || "http://127.0.0.1:5173";

app.use(
  cors({
    origin: corsOrigin
  })
);
app.use(express.json({ limit: "8mb" }));

app.get("/api/health", async (_req, res) => {
  try {
    await connectToDatabase();
    res.json({
      ok: true,
      database: "connected"
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      database: "disconnected",
      error: error instanceof Error ? error.message : "Database connection failed"
    });
  }
});

app.use("/api/ai", aiRoutes);
app.use("/api/finance", financeRoutes);
app.use("/api/market", marketRoutes);

app.listen(port, async () => {
  try {
    await connectToDatabase();
    console.log(`Kisan backend listening on http://127.0.0.1:${port}`);
    console.log("MongoDB Atlas connected.");
  } catch (error) {
    console.log(`Kisan backend listening on http://127.0.0.1:${port}`);
    console.log(
      `MongoDB not connected yet: ${error instanceof Error ? error.message : "unknown connection error"}`
    );
  }
});
