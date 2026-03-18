const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant"
  },
  name: String,
  comment: String,
  rating: Number
});

module.exports = mongoose.model("Review", reviewSchema);