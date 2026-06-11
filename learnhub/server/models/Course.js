import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: String,
  videoUrl: String,

  // ✅ ADD THIS
  quiz: [
    {
      question: String,
      options: [String],
      answer: String,
    },
  ],
});

const moduleSchema = new mongoose.Schema({
  title: String,
  lessons: [lessonSchema],
});

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  thumbnail: String,
  duration: Number,
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  modules: [moduleSchema], // ✅ IMPORTANT
});

export default mongoose.model("Course", courseSchema);