const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true }, // hashed password
  pin: { type: String } // hashed login PIN
});

module.exports = mongoose.model("User", userSchema);
