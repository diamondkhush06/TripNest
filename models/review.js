const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
  comment: {
    type: String,
    required: [true, "Comment is required."],
    minlength: [3, "Comment must be at least 3 characters long."]
  },
  rating: {
    type: Number,
    required: [true, "Rating is required."],
    min: [1, "Rating must be at least 1."],
    max: [5, "Rating cannot be more than 5."]
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  author:{
    type:Schema.Types.ObjectId,
    ref:"User",
  },
});

module.exports = mongoose.model("Review", reviewSchema);
