const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

  // ✅ ADD THIS
  role: {
    type: String,
    enum: ["student", "admin"],
    default: "student"
  },

  // ✅ ADD THIS
  resetToken: String,
  resetTokenExpire: Date
});

module.exports = mongoose.model("User", userSchema);