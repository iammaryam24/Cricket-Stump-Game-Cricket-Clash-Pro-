import express from "express";
import fs from "fs-extra";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const DATA_FILE = "./calculations.json";

// ✅ Get all calculation history
app.get("/history", async (req, res) => {
  const data = await fs.readJson(DATA_FILE);
  res.json(data);
});

// ✅ Add a new calculation
app.post("/calculate", async (req, res) => {
  const { expression, result } = req.body;
  if (!expression || !result) {
    return res.status(400).json({ error: "Invalid data" });
  }

  const data = await fs.readJson(DATA_FILE);
  data.push({ expression, result });
  await fs.writeJson(DATA_FILE, data, { spaces: 2 });

  res.json({ success: true, history: data });
});

// Start server
app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
