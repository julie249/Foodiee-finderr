const express = require("express");
const router = express.Router();

const Review = require("../models/Review");

// GET reviews for a restaurant
router.get("/:restaurantId", async (req, res) => {
  try {
    const reviews = await Review.find({
      restaurantId: req.params.restaurantId
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD review
router.post("/", async (req, res) => {
  try {
    const review = new Review(req.body);
    const savedReview = await review.save();
    res.json(savedReview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;