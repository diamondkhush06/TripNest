//Mongoose's built-in schema validation system
// joi is given in the video

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: [true, "Title is required."],
    validate: {
      validator: function (v) {
        return isNaN(v); // Reject purely numeric titles like "123"
      },
      message: "Title cannot be a number.",
    },
  },
  description: {
    type: String,
    required: [true, "Description is required."]
  },
  image: {
    filename: String,
    url: {
      type: String,
      required: true,
      default:
        "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3",
    },
  },
  price: {
    type: Number,
    required: [true, "Price is required."],
    min: [0, "Price cannot be negative."]
  },
  location: {
    type: String,
    required: [true, "Location is required."],
    validate: {
      validator: function (v) {
        return isNaN(v);
      },
      message: "Location cannot be a number.",
    },
  },
  country: {
    type: String,
    required: [true, "Country is required."],
    validate: {
      validator: function (v) {
        return isNaN(v);
      },
      message: "Country cannot be a number.",
    },
  },
  reviews:[
    {
      type: Schema.Types.ObjectId,
      ref:"Review",
    }
  ],
  owner:{
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  geometry: {
  type: {
    type: String, // Don't do `{ location: { type: String } }`
    enum: ['Point'], // 'geometry.type' must be 'Point'
    required: true,
  },
  coordinates: {
    type: [Number],
    required: true,
  }
},

});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
