const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const stream = require("stream");

const { getTopProducts } = require("../utils/dataProcessor");
const { generateInsights } = require("../utils/insightGenerator");

const router = express.Router();

// ✅ Use memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const results = [];

    // ✅ Convert buffer to stream
    const bufferStream = new stream.PassThrough();
    bufferStream.end(req.file.buffer);

    bufferStream
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", () => {
        // 🔥 Convert sales to number (IMPORTANT FIX)
        const formattedData = results.map((item) => ({
          ...item,
          sales: Number(item.sales),
        }));

        // ✅ Day 5 logic
        const topSales = getTopProducts(formattedData, "name", "sales", 3);

        // ✅ Day 12 logic (NEW)
        const insights = generateInsights(formattedData);

        res.json({
          message: "CSV parsed successfully",
          rows: formattedData.length,
          preview: formattedData,
          topSales,
          insights, // 🔥 NEW FIELD
        });
      });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;