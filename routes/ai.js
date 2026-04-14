const express = require("express");
const router = express.Router();

const { processQuery } = require("../controllers/aiController");

// ✅ API Route
router.post("/", async (req, res) => {
  try {
    console.log("📥 BODY RECEIVED:", req.body);

    const { query, data } = req.body;

    // ✅ Validation
    if (!query) {
      return res.json({ answer: "There is no question to answer." });
    }

    // ✅ Process AI
    const result = await processQuery(query, data);

    // ✅ Send response
    res.json({ answer: result });

  } catch (err) {
    console.error("🔥 AI ROUTE ERROR:", err);
    res.status(500).json({ error: "AI failed" });
  }
});

module.exports = router;