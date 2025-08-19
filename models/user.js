const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

// Define the user schema
const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    lowercase: true    // Normalize for consistency
  },
  avatar: {
    type: String,
    default: function () {
      // Default PNG avatar using Multiavatar with generic name
      return "https://api.dicebear.com/7.x/thumbs/png?seed=defaultuser";
    }
  }
});

// Plugin to add username, hash, salt, and passport methods
userSchema.plugin(passportLocalMongoose);

// Export the model
module.exports = mongoose.model("User", userSchema);
