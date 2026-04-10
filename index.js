require("dotenv").config();

const express = require("express");
const cors = require("cors");
const aiRoute = require("./routes/ai");
const app = express();
// ✅ Enable CORS (MUST be before routes)
app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    methods: ["GET", "POST"],
  })
);

// ✅ Middleware
app.use(express.json());
app.use("/ai", aiRoute);
// ✅ Routes
const uploadRoute = require("./routes/upload");
app.use("/upload", uploadRoute);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server Running");
});

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});