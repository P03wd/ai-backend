const express = require("express");
const router = express.Router();

const { processQuery } = require("../controllers/aiController");

router.post("/", async (req, res) => {
  try {
    console.log("🔥 BODY RECEIVED:", req.body);

    const { query, data } = req.body;

    if (!query) {
      return res.json({ answer: "There is no question to answer." });
    }

    const result = await processQuery(query, data);

    res.json({ answer: result });

  } catch (err) {
    console.error("AI ERROR:", err);
    res.status(500).json({ error: "AI failed" });
  }
});

module.exports = router;