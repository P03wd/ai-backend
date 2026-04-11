require("dotenv").config();

const express = require("express");
const cors = require("cors");
const aiRoute = require("./routes/ai");
const app = express();
// ✅ Enable CORS (MUST be before routes)
app.use(
  cors({
    origin: ["http://localhost:3000",
    "https://ai-frontend-vf6b.vercel.app",
  "https://ai-frontend-ashy.vercel.app",], // frontend URL
    methods: ["GET", "POST"],
    credentials: true,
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