// Import packages
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the StudyCycle API!"
  });
});

// Test server
app.get("/api/test", (req, res) => {
  res.json({
    message: "StudyCycle backend is working!"
  });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`StudyCycle server running on port ${PORT}`);
});