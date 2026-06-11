import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: String,
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  },
 }, { timestamps: true }); 


export default mongoose.model("Quiz", quizSchema);