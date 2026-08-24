require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes mounting
// Supports both direct paths (/register, /login, /profile) and API prefixed (/api/register, etc)
app.use("/api", authRoutes);
app.use("/", authRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    dbConnected: mongoose.connection.readyState === 1,
    timestamp: new Date(),
  });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/task4_auth";

// MongoDB Connection with silent fallback
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected successfully to MongoDB database!");
  })
  .catch((err) => {
    console.warn("⚠️ MongoDB Connection warning:", err.message);
    console.warn("💡 Running backend with in-memory store mode for instant demo testing.");
  });

app.listen(PORT, () => {
  console.log(`🚀 Task-4 Auth Backend Server running on http://localhost:${PORT}`);
});
