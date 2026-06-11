import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  score: Number,
  total: Number,
  date: {
    type: String, // store as "2026-04-08"
  },
});

export default mongoose.model("Result", resultSchema);