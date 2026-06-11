import mongoose from "mongoose";

const dailyQuizSessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: String, // "2026-04-20"
  questions: [
    {
      question: String,
      options:  [String],
      answer:   String,
      topic:    String,
    },
  ],
});

export default mongoose.model("DailyQuizSession", dailyQuizSessionSchema);