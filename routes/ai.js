// const express = require("express");
// const router = express.Router();
// const { processQuery } = require("../controllers/aiController");

// router.post("/", async (req, res) => {
//   const { query, data } = req.body;

//   try {
//     const result = await processQuery(query, data);
//     res.json({ answer: result });
//   } catch (err) {
//     res.status(500).json({ error: "AI failed" });
//   }
// });

// module.exports = router;
const express = require("express");
const router = express.Router();

const { processQuery } = require("../controllers/aiController");

// ✅ Directly use controller
router.post("/", processQuery);

module.exports = router;