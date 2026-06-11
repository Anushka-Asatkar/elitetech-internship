import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  skills: String,
experience: String,
linkedin: String,
portfolio: String,
bio: String,
rejectionReason: String,
certificate: String,

  role: {
  type: String,
  enum: ["student", "instructor", "admin"],
  default: "student",
},

status: {
  type: String,
  enum: ["pending", "approved", "rejected"],
  default: "approved", // student default approved
},

progress: [
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
    completedLessons: [Number],
    lastLesson: Number,
    completed: { type: Boolean, default: false },
  },
],
});

export default mongoose.model("User", userSchema);