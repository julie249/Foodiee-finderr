const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

const reviewRoutes = require("./routes/reviews");

app.use("/api/reviews", reviewRoutes);
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/foodieFinder")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("MongoDB Connection Error:", err));

// Routes
const restaurantRoutes = require("./routes/restaurants");
app.use("/api/restaurants", restaurantRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Foodie Finder API Running");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});